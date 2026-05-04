import { useSettings } from '../contexts/SettingsContext';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

const History = () => {
  const { history } = useSettings();

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">Campaign History</h1>
        <p className="text-gray-400">View logs of sent emails, cover letters, and suggested resume updates.</p>
      </div>

      <div className="space-y-6">
        {history.length === 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-12 rounded-2xl shadow-xl text-center">
            <Clock className="mx-auto text-gray-500 mb-4" size={48} />
            <h3 className="text-xl text-gray-300 font-medium">No history yet</h3>
            <p className="text-gray-500 mt-2">Emails you send will appear here.</p>
          </div>
        ) : (
          history.map(record => (
            <div key={record.id} className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
              {/* Left sidebar: Meta info */}
              <div className="md:w-1/3 bg-gray-900/50 p-6 border-b md:border-b-0 md:border-r border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  {record.target.status === 'completed' ? (
                    <CheckCircle2 className="text-green-500" size={20} />
                  ) : (
                    <XCircle className="text-red-500" size={20} />
                  )}
                  <span className="font-semibold text-gray-100">{record.target.companyName}</span>
                </div>
                <div className="space-y-2 text-sm text-gray-400">
                  <p><strong className="text-gray-300">To:</strong> {record.target.email}</p>
                  {record.target.contactName && <p><strong className="text-gray-300">Contact:</strong> {record.target.contactName}</p>}
                  <p><strong className="text-gray-300">Time:</strong> {new Date(record.timestamp).toLocaleString()}</p>
                </div>
              </div>
              
              {/* Right content: Email & Resume */}
              <div className="md:w-2/3 p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-purple-400 mb-2 uppercase tracking-wider">Sent Cover Letter</h4>
                  <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-gray-300 text-sm whitespace-pre-wrap max-h-60 overflow-y-auto">
                    {record.bodySent}
                  </div>
                </div>

                {record.resumeUpdates && (
                  <div>
                    <h4 className="text-sm font-semibold text-pink-400 mb-2 uppercase tracking-wider">AI Suggested Resume Updates</h4>
                    <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-gray-300 text-sm whitespace-pre-wrap max-h-40 overflow-y-auto">
                      {record.resumeUpdates}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
