import { useSettings } from '../contexts/SettingsContext';

const Settings = () => {
  const {
    cvDetails, setCvDetails,
    openAiKey, setOpenAiKey,
    temperature, setTemperature,
    smtpHost, setSmtpHost,
    smtpPort, setSmtpPort,
    smtpUser, setSmtpUser,
    smtpPass, setSmtpPass,
    senderEmail, setSenderEmail,
    scheduleDelay, setScheduleDelay,
  } = useSettings();

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 mb-2">Configuration</h1>
        <p className="text-gray-400">Manage your CV context, API keys, and Email settings here. Nothing is saved to a server.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: AI Settings */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center gap-2">
            <span className="bg-blue-500/20 text-blue-400 p-2 rounded-lg">🤖</span> AI Setup
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">OpenAI API Key</label>
              <input 
                type="password" 
                value={openAiKey}
                onChange={e => setOpenAiKey(e.target.value)}
                placeholder="sk-..."
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Temperature ({temperature})
              </label>
              <input 
                type="range" 
                min="0" max="2" step="0.1" 
                value={temperature}
                onChange={e => setTemperature(parseFloat(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Your CV & Context</label>
              <textarea 
                value={cvDetails}
                onChange={e => setCvDetails(e.target.value)}
                placeholder="Paste your full CV and any specific instructions about your background here..."
                rows={8}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Right Column: Email Settings */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 p-6 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-400 p-2 rounded-lg">✉️</span> Email & SMTP Setup
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Sender Email</label>
              <input 
                type="email" 
                value={senderEmail}
                onChange={e => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">SMTP Host</label>
                <input 
                  type="text" 
                  value={smtpHost}
                  onChange={e => setSmtpHost(e.target.value)}
                  placeholder="smtp.example.com"
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">SMTP Port</label>
                <input 
                  type="text" 
                  value={smtpPort}
                  onChange={e => setSmtpPort(e.target.value)}
                  placeholder="587"
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">SMTP Username</label>
              <input 
                type="text" 
                value={smtpUser}
                onChange={e => setSmtpUser(e.target.value)}
                placeholder="Username or Email"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">SMTP Password</label>
              <input 
                type="password" 
                value={smtpPass}
                onChange={e => setSmtpPass(e.target.value)}
                placeholder="********"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            <div className="pt-2">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Schedule Delay (seconds)
              </label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="10" max="300" step="10" 
                  value={scheduleDelay}
                  onChange={e => setScheduleDelay(parseInt(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <span className="text-gray-100 font-mono bg-gray-900 px-3 py-1 rounded border border-gray-700">{scheduleDelay}s</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">Delay between sending each email (10 sec to 5 min).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
