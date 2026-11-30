import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { EventRecord } from './types';

type SavedContextValue = {
  saved: EventRecord[];
  isSaved: (id: string) => boolean;
  toggleSaved: (event: EventRecord) => Promise<void>;
};

const SavedContext = createContext<SavedContextValue | null>(null);
const SAVED_KEY = '@b211210567/saved-events';

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<EventRecord[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(SAVED_KEY).then((value) => {
      if (value) setSaved(JSON.parse(value));
    });
  }, []);

  const persist = (next: EventRecord[]) => {
    setSaved(next);
    AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
  };

  const isSaved = (id: string) => saved.some((item) => item.id === id);

  const toggleSaved = async (event: EventRecord) => {
    const exists = saved.some((item) => item.id === event.id);
    persist(exists ? saved.filter((item) => item.id !== event.id) : [event, ...saved]);
  };

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (!context) throw new Error('useSaved SavedProvider içinde kullanılmalıdır');
  return context;
}
