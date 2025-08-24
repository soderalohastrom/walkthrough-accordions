import { useState } from 'react';
import type { Story } from '../types/Story';
import { useStorage } from '../services/storage/StorageContext';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { PlusIcon, EyeOpenIcon, TrashIcon } from '@radix-ui/react-icons';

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

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-muted-foreground">Loading stories...</p>
    </div>
  );
  
  if (error) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-destructive">Error loading stories: {error.message}</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold">Story Collection</CardTitle>
          <Button 
            onClick={() => setIsCreating(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <PlusIcon className="mr-2 h-4 w-4" />
            Create New Story
          </Button>
        </CardHeader>
      </Card>

      {isCreating && (
        <Card className="mb-6 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-lg">Create New Story</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="text"
              value={newStoryTitle}
              onChange={(e) => setNewStoryTitle(e.target.value)}
              placeholder="Enter story title..."
              className="text-base"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateStory();
                if (e.key === 'Escape') setIsCreating(false);
              }}
              autoFocus
            />
            <div className="flex gap-2">
              <Button onClick={handleCreateStory} disabled={!newStoryTitle.trim()}>
                Create Story
              </Button>
              <Button variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(stories || []).map(story => (
          <Card key={story.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg leading-tight">{story.title}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{story.sections.length} section{story.sections.length !== 1 ? 's' : ''}</span>
                <span>Updated {new Date(story.lastUpdated).toLocaleDateString()}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onSelectStory(story.id)}
                  className="flex-1"
                >
                  <EyeOpenIcon className="mr-2 h-4 w-4" />
                  View
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDeleteStory(story.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                >
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {stories.length === 0 && !isCreating && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
              <PlusIcon className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No stories yet</h3>
            <p className="text-muted-foreground mb-4 max-w-sm mx-auto">
              Get started by creating your first story to organize your documentation and walkthroughs.
            </p>
            <Button onClick={() => setIsCreating(true)} className="bg-blue-600 hover:bg-blue-700">
              <PlusIcon className="mr-2 h-4 w-4" />
              Create Your First Story
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StoryManager;