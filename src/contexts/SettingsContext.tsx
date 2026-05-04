import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface Target {
  id: string;
  email: string;
  companyName: string;
  contactName: string;
  jobDescription: string;
  specialRequests: string;
  status: 'pending' | 'generating' | 'sending' | 'completed' | 'failed';
  error?: string;
}

export interface HistoryRecord {
  id: string;
  timestamp: string;
  target: Target;
  promptSent: string;
  bodySent: string;
  resumeUpdates: string;
}

interface SettingsContextType {
  cvDetails: string;
  setCvDetails: (val: string) => void;
  openAiKey: string;
  setOpenAiKey: (val: string) => void;
  temperature: number;
  setTemperature: (val: number) => void;
  smtpHost: string;
  setSmtpHost: (val: string) => void;
  smtpPort: string;
  setSmtpPort: (val: string) => void;
  smtpUser: string;
  setSmtpUser: (val: string) => void;
  smtpPass: string;
  setSmtpPass: (val: string) => void;
  senderEmail: string;
  setSenderEmail: (val: string) => void;
  scheduleDelay: number;
  setScheduleDelay: (val: number) => void;
  targets: Target[];
  setTargets: React.Dispatch<React.SetStateAction<Target[]>>;
  history: HistoryRecord[];
  setHistory: React.Dispatch<React.SetStateAction<HistoryRecord[]>>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [cvDetails, setCvDetails] = useState('');
  const [openAiKey, setOpenAiKey] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [smtpHost, setSmtpHost] = useState('');
  const [smtpPort, setSmtpPort] = useState('587');
  const [smtpUser, setSmtpUser] = useState('');
  const [smtpPass, setSmtpPass] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [scheduleDelay, setScheduleDelay] = useState(10);
  const [targets, setTargets] = useState<Target[]>([]);
  const [history, setHistory] = useState<HistoryRecord[]>([]);

  return (
    <SettingsContext.Provider
      value={{
        cvDetails, setCvDetails,
        openAiKey, setOpenAiKey,
        temperature, setTemperature,
        smtpHost, setSmtpHost,
        smtpPort, setSmtpPort,
        smtpUser, setSmtpUser,
        smtpPass, setSmtpPass,
        senderEmail, setSenderEmail,
        scheduleDelay, setScheduleDelay,
        targets, setTargets,
        history, setHistory
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
