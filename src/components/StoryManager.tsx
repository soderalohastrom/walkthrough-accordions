import { useState } from 'react';
import './StoryManager.css';
import type { Story } from '../types/Story';
import { useStorage } from '../services/storage/StorageContext'; // Updated import path

interface StoryManagerProps {
  onSelectStory: (storyId: string | null) => void;
}

const StoryManager = ({ onSelectStory }: StoryManagerProps) => {
  const { stories, saveStory, deleteStory, loading, error } = useStorage(); // Get stories and functions from context
  const [isCreating, setIsCreating] = useState(false);
  const [newStoryTitle, setNewStoryTitle] = useState('');

  const handleCreateStory = async () => { // Made async
    if (!newStoryTitle.trim()) return;

    const newStory: Story = {
      id: Date.now().toString(), // Consider a more robust ID generation for production
      title: newStoryTitle.trim(),
      lastUpdated: new Date(),
      sections: []
    };

    try {
      await saveStory(newStory); // Use saveStory from context
      setNewStoryTitle('');
      setIsCreating(false);
    } catch (e) {
      console.error("Failed to save story:", e);
      // Optionally, display an error message to the user
    }
  };

  const handleDeleteStory = async (storyId: string) => { // Made async
    try {
      await deleteStory(storyId); // Use deleteStory from context
      onSelectStory(null); // Navigate away or clear selection
    } catch (e) {
      console.error("Failed to delete story:", e);
      // Optionally, display an error message to the user
    }
  };

  if (loading) return <p>Loading stories...</p>;
  if (error) return <p>Error loading stories: {error.message}</p>;

  return (
    <div className="story-manager">
      <div className="story-manager-header">
        <h2>Story Collection</h2>
        <button 
          className="create-button"
          onClick={() => setIsCreating(true)}
        >
          Create New Story
        </button>
      </div>

      {isCreating && (
        <div className="create-story-form">
          <input
            type="text"
            value={newStoryTitle}
            onChange={(e) => setNewStoryTitle(e.target.value)}
            placeholder="Enter story title..."
          />
          <div className="create-story-actions">
            <button onClick={handleCreateStory}>Create</button>
            <button onClick={() => setIsCreating(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="story-list">
        {(stories || []).map(story => ( // Use stories from context, ensure it's an array
          <div key={story.id} className="story-item">
            <div className="story-info">
              <h3>{story.title}</h3>
              <p>Last updated: {new Date(story.lastUpdated).toLocaleDateString()}</p> 
            </div>
            <div className="story-actions">
              <button onClick={() => onSelectStory(story.id)}>View</button>
              <button onClick={() => handleDeleteStory(story.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryManager;