import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import type { Target } from '../contexts/SettingsContext';
import Papa from 'papaparse';
import { Plus, Upload, Trash2 } from 'lucide-react';

const Audience = () => {
  const { targets, setTargets } = useSettings();
  const [manualTarget, setManualTarget] = useState<Partial<Target>>({
    email: '',
    companyName: '',
    contactName: '',
    jobDescription: '',
    specialRequests: ''
  });

  const handleAddManual = () => {
    if (!manualTarget.email || !manualTarget.companyName) return;
    const newTarget: Target = {
      id: crypto.randomUUID(),
      email: manualTarget.email,
      companyName: manualTarget.companyName,
      contactName: manualTarget.contactName || '',
      jobDescription: manualTarget.jobDescription || '',
      specialRequests: manualTarget.specialRequests || '',
      status: 'pending'
    };
    setTargets([...targets, newTarget]);
    setManualTarget({ email: '', companyName: '', contactName: '', jobDescription: '', specialRequests: '' });
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedTargets: Target[] = results.data.map((row: any) => ({
          id: crypto.randomUUID(),
          email: row.email || row.Email || '',
          companyName: row.companyName || row.company_name || row['Company Name'] || '',
          contactName: row.contactName || row.contact_name || row['Contact Name'] || '',
          jobDescription: row.jobDescription || row.job_description || row['Job Description'] || '',
          specialRequests: row.specialRequests || row.special_requests || row['Special Requests'] || '',
          status: 'pending' as const
        })).filter(t => t.email && t.companyName);

        setTargets(prev => [...prev, ...parsedTargets].slice(0, 1000));
      }
    });
  };

  const removeTarget = (id: string) => {
    setTargets(targets.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600 mb-2">Audience ({targets.length})</h1>
          <p className="text-gray-400">Add targets manually (up to 100) or import via CSV (up to 1000).</p>
        </div>
        <label className="cursor-pointer bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-teal-500/20">
          <Upload size={18} /> Import CSV
          <input type="file" accept=".csv" className="hidden" onChange={handleCSVUpload} />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Manual Entry Form */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-xl lg:col-span-1 h-fit">
          <h2 className="text-xl font-semibold mb-4 text-gray-100">Add Target</h2>
          <div className="space-y-4">
            <input 
              type="email" placeholder="Email (Required)" 
              value={manualTarget.email} onChange={e => setManualTarget({...manualTarget, email: e.target.value})}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
            <input 
              type="text" placeholder="Company Name (Required)" 
              value={manualTarget.companyName} onChange={e => setManualTarget({...manualTarget, companyName: e.target.value})}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
            <input 
              type="text" placeholder="Contact Name" 
              value={manualTarget.contactName} onChange={e => setManualTarget({...manualTarget, contactName: e.target.value})}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
            <textarea 
              placeholder="Job Description" rows={3}
              value={manualTarget.jobDescription} onChange={e => setManualTarget({...manualTarget, jobDescription: e.target.value})}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none"
            ></textarea>
            <textarea 
              placeholder="Special Requests (e.g. emphasize my python skills)" rows={2}
              value={manualTarget.specialRequests} onChange={e => setManualTarget({...manualTarget, specialRequests: e.target.value})}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all resize-none"
            ></textarea>
            <button 
              onClick={handleAddManual}
              disabled={!manualTarget.email || !manualTarget.companyName}
              className="w-full bg-teal-600 hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2 rounded-lg transition-colors flex justify-center items-center gap-2"
            >
              <Plus size={18} /> Add Target
            </button>
          </div>
        </div>

        {/* Targets List */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-xl lg:col-span-2 overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-gray-700 bg-gray-800">
            <h2 className="font-semibold text-gray-100">Target List</h2>
          </div>
          <div className="overflow-y-auto flex-1 p-4 space-y-3">
            {targets.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500">
                No targets added yet.
              </div>
            ) : (
              targets.map(target => (
                <div key={target.id} className="bg-gray-900 border border-gray-700 p-4 rounded-xl flex justify-between group hover:border-gray-600 transition-colors">
                  <div>
                    <h3 className="font-medium text-gray-100">{target.companyName} <span className="text-gray-500 text-sm font-normal">({target.email})</span></h3>
                    {target.contactName && <p className="text-sm text-gray-400 mt-1">Contact: {target.contactName}</p>}
                    <div className="flex gap-4 mt-2">
                      {target.jobDescription && <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded truncate max-w-[200px]">JD: {target.jobDescription}</span>}
                      {target.specialRequests && <span className="text-xs bg-teal-900/30 text-teal-400 px-2 py-1 rounded truncate max-w-[200px]">Note: {target.specialRequests}</span>}
                    </div>
                  </div>
                  <button onClick={() => removeTarget(target.id)} className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Audience;
