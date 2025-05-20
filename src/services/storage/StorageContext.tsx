import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Story } from '../../types/Story';
import type { StorageProvider } from './StorageProvider';
import { LocalStorageProvider } from './LocalStorageProvider';
import { SQLiteProvider } from './SQLiteProvider';

interface StorageContextType {
  stories: Story[];
  loading: boolean;
  error: Error | null;
  refreshStories: () => Promise<void>;
  saveStory: (story: Story) => Promise<void>;
  deleteStory: (id: string) => Promise<void>;
  exportData: () => Promise<string>;
  importData: (data: string) => Promise<void>;
}

const StorageContext = createContext<StorageContextType | null>(null);

export const useStorage = () => {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
};

interface StorageProviderProps {
  children: React.ReactNode;
}

export const StorageProviderComponent: React.FC<StorageProviderProps> = ({ children }) => {
  const [provider] = useState<StorageProvider>(() => {
    // In production, use the API URL from environment variables
    const apiUrl = import.meta.env.VITE_STORAGE_API_URL;
    return apiUrl ? new SQLiteProvider(apiUrl) : new LocalStorageProvider();
  });

  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const refreshStories = async () => {
    try {
      setLoading(true);
      const stories = await provider.getStories();
      setStories(stories);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e : new Error('Failed to fetch stories'));
    } finally {
      setLoading(false);
    }
  };

  const saveStory = async (story: Story) => {
    await provider.saveStory(story);
    await refreshStories();
  };

  const deleteStory = async (id: string) => {
    await provider.deleteStory(id);
    await refreshStories();
  };

  const exportData = async () => {
    return provider.exportData();
  };

  const importData = async (data: string) => {
    await provider.importData(data);
    await refreshStories();
  };

  useEffect(() => {
    provider.initialize().then(refreshStories);
  }, []);

  return (
    <StorageContext.Provider value={{
      stories,
      loading,
      error,
      refreshStories,
      saveStory,
      deleteStory,
      exportData,
      importData
    }}>
      {children}
    </StorageContext.Provider>
  );
};