import type { Story } from '../types/Story';

export interface StorageProvider {
  // Core operations
  getStories(): Promise<Story[]>;
  getStory(id: string): Promise<Story | null>;
  saveStory(story: Story): Promise<void>;
  deleteStory(id: string): Promise<void>;
  
  // Backup/Restore
  exportData(): Promise<string>;
  importData(data: string): Promise<void>;
  
  // Initialization
  initialize(): Promise<void>;
}