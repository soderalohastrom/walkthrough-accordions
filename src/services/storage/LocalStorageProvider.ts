import type { Story } from '../../types/Story';
import type { StorageProvider } from './StorageProvider';

const STORAGE_KEY = 'walkthrough_accordions_stories';

export class LocalStorageProvider implements StorageProvider {
  private stories: Story[] = [];

  async initialize(): Promise<void> {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        this.stories = JSON.parse(storedData).map((story: any) => ({
          ...story,
          lastUpdated: new Date(story.lastUpdated)
        }));
      }
    } catch (error) {
      console.error('Failed to initialize local storage:', error);
      this.stories = [];
    }
  }

  async getStories(): Promise<Story[]> {
    return this.stories;
  }

  async getStory(id: string): Promise<Story | null> {
    return this.stories.find(story => story.id === id) || null;
  }

  async saveStory(story: Story): Promise<void> {
    const index = this.stories.findIndex(s => s.id === story.id);
    if (index >= 0) {
      this.stories[index] = story;
    } else {
      this.stories.push(story);
    }
    await this.persistToStorage();
  }

  async deleteStory(id: string): Promise<void> {
    this.stories = this.stories.filter(story => story.id !== id);
    await this.persistToStorage();
  }

  async exportData(): Promise<string> {
    return JSON.stringify(this.stories, null, 2);
  }

  async importData(data: string): Promise<void> {
    try {
      const parsedData = JSON.parse(data);
      if (Array.isArray(parsedData)) {
        this.stories = parsedData.map(story => ({
          ...story,
          lastUpdated: new Date(story.lastUpdated)
        }));
        await this.persistToStorage();
      }
    } catch (error) {
      console.error('Failed to import data:', error);
      throw new Error('Invalid import data format');
    }
  }

  private async persistToStorage(): Promise<void> {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.stories));
    } catch (error) {
      console.error('Failed to persist to local storage:', error);
      throw new Error('Failed to save data');
    }
  }
}