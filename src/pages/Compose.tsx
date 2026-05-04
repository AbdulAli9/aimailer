import React, { useState, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import type { HistoryRecord } from '../contexts/SettingsContext';
import { Play, Square, Loader2, AlertCircle } from 'lucide-react';
import { generateEmailContent } from '../lib/aiService';
import { sendEmail } from '../lib/emailService';

const Compose = () => {
  const {
    cvDetails, openAiKey, temperature,
    smtpHost, smtpPort, smtpUser, smtpPass, senderEmail,
    scheduleDelay, targets, setTargets, setHistory
  } = useSettings();

  const [isRunning, setIsRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Idle');

  // Pause reference
  const isRunningRef = React.useRef(isRunning);
  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  const pendingTargets = targets.filter(t => t.status === 'pending' || t.status === 'failed');

  const startCampaign = async () => {
    if (pendingTargets.length === 0) {
      alert("No pending targets found. Please add targets in the Audience tab.");
      return;
    }
    if (!openAiKey || !cvDetails) {
      alert("Please configure your AI Key and CV details in Settings.");
      return;
    }
    if (!smtpHost || !smtpUser || !smtpPass || !senderEmail) {
      alert("Please configure your SMTP details in Settings.");
      return;
    }

    setIsRunning(true);
    setStatusMessage('Starting campaign...');

    for (let i = 0; i < targets.length; i++) {
      if (!isRunningRef.current) break;
      const target = targets[i];
      if (target.status === 'completed') continue;

      setStatusMessage(`Processing target: ${target.companyName}...`);

      // Mark generating
      setTargets(prev => prev.map(t => t.id === target.id ? { ...t, status: 'generating' } : t));

      try {
        // Step 1: AI Generation
        setStatusMessage(`Generating personalized cover letter for ${target.companyName}...`);
        const { coverLetter, resumeUpdates } = await generateEmailContent(
          openAiKey, temperature, cvDetails, target
        );

        if (!isRunningRef.current) break;

        // Step 2: Sending Email
        setStatusMessage(`Sending email to ${target.email}...`);
        setTargets(prev => prev.map(t => t.id === target.id ? { ...t, status: 'sending' } : t));
        
        const subject = `Job Application - ${target.companyName}`;
        await sendEmail(
          smtpHost, smtpPort, smtpUser, smtpPass, senderEmail,
          target.email, subject, coverLetter
        );

        // Step 3: Log History and Mark Completed
        const newRecord: HistoryRecord = {
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
          target: { ...target, status: 'completed' },
          promptSent: `Generated for ${target.companyName} at Temp ${temperature}`,
          bodySent: coverLetter,
          resumeUpdates: resumeUpdates
        };
        
        setHistory(prev => [newRecord, ...prev]);
        setTargets(prev => prev.map(t => t.id === target.id ? { ...t, status: 'completed' } : t));
        setStatusMessage(`Successfully sent to ${target.companyName}.`);

      } catch (err: any) {
        setStatusMessage(`Error on ${target.companyName}: ${err.message}`);
        setTargets(prev => prev.map(t => t.id === target.id ? { ...t, status: 'failed', error: err.message } : t));
      }

      // Step 4: Delay logic
      if (isRunningRef.current && i < targets.length - 1) {
        setStatusMessage(`Waiting ${scheduleDelay} seconds before next target...`);
        await new Promise(resolve => setTimeout(resolve, scheduleDelay * 1000));
      }
    }

    setIsRunning(false);
    setStatusMessage('Campaign finished.');
  };

  const stopCampaign = () => {
    setIsRunning(false);
    setStatusMessage('Campaign paused.');
  };

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 mb-2">Campaign Runner</h1>
        <p className="text-gray-400">Generate personalized cover letters and dispatch emails automatically.</p>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center">
        
        <div className="mb-8 flex gap-8">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-gray-100">{targets.length}</span>
            <span className="text-gray-400 text-sm uppercase tracking-wider">Total Targets</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-yellow-500">{pendingTargets.length}</span>
            <span className="text-gray-400 text-sm uppercase tracking-wider">Pending</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold text-green-500">{targets.filter(t => t.status === 'completed').length}</span>
            <span className="text-gray-400 text-sm uppercase tracking-wider">Sent</span>
          </div>
        </div>

        <div className="mb-8 bg-gray-900 w-full rounded-xl p-4 border border-gray-700 font-mono text-sm min-h-[60px] flex items-center justify-center">
          {isRunning ? (
            <span className="flex items-center gap-2 text-orange-400"><Loader2 className="animate-spin" size={16} /> {statusMessage}</span>
          ) : (
            <span className="text-gray-500">{statusMessage}</span>
          )}
        </div>

        <div className="flex gap-4">
          {!isRunning ? (
            <button 
              onClick={startCampaign}
              className="bg-orange-600 hover:bg-orange-500 text-white font-semibold py-3 px-8 rounded-full transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <Play fill="currentColor" size={20} /> Start Campaign
            </button>
          ) : (
            <button 
              onClick={stopCampaign}
              className="bg-red-600 hover:bg-red-500 text-white font-semibold py-3 px-8 rounded-full transition-all flex items-center gap-2 shadow-lg shadow-red-500/20 animate-pulse"
            >
              <Square fill="currentColor" size={20} /> Stop Campaign
            </button>
          )}
        </div>

      </div>
      
      <div className="mt-8 bg-blue-900/20 border border-blue-900/50 rounded-xl p-4 flex gap-3 text-blue-200 text-sm">
        <AlertCircle className="shrink-0 text-blue-400" />
        <p><strong>Note:</strong> Keep this tab open while the campaign is running. Closing the tab will abort the process.</p>
      </div>

    </div>
  );
};

export default Compose;
