
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, User } from '../types';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  isAdmin: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('bn');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    document.body.className = `lang-${lang} bg-[#F9FAFB]`;
    document.documentElement.lang = lang;
  }, [lang]);

  const isAdmin = user?.role === 'Admin';

  return (
    <AppContext.Provider value={{ lang, setLang, user, setUser, isAdmin }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
