import type { Story } from '../../types/Story';
import type { StorageProvider } from './StorageProvider';

export class SQLiteProvider implements StorageProvider {
  private apiUrl: string;

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }

  async initialize(): Promise<void> {
    // Check connection to API
    try {
      const response = await fetch(`${this.apiUrl}/health`);
      if (!response.ok) {
        throw new Error('Failed to connect to storage API');
      }
    } catch (error) {
      console.error('Storage API connection failed:', error);
      throw error;
    }
  }

  async getStories(): Promise<Story[]> {
    const response = await fetch(`${this.apiUrl}/stories`);
    if (!response.ok) {
      throw new Error('Failed to fetch stories');
    }
    const stories = await response.json();
    return stories.map((story: any) => ({
      ...story,
      lastUpdated: new Date(story.lastUpdated)
    }));
  }

  async getStory(id: string): Promise<Story | null> {
    const response = await fetch(`${this.apiUrl}/stories/${id}`);
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Failed to fetch story');
    }
    const story = await response.json();
    return {
      ...story,
      lastUpdated: new Date(story.lastUpdated)
    };
  }

  async saveStory(story: Story): Promise<void> {
    const response = await fetch(`${this.apiUrl}/stories/${story.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(story)
    });
    if (!response.ok) {
      throw new Error('Failed to save story');
    }
  }

  async deleteStory(id: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/stories/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Failed to delete story');
    }
  }

  async exportData(): Promise<string> {
    const response = await fetch(`${this.apiUrl}/export`);
    if (!response.ok) {
      throw new Error('Failed to export data');
    }
    return response.text();
  }

  async importData(data: string): Promise<void> {
    const response = await fetch(`${this.apiUrl}/import`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: data
    });
    if (!response.ok) {
      throw new Error('Failed to import data');
    }
  }
}