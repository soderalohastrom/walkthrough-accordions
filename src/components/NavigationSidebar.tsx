import React from 'react';
import type { Story } from '../types/Story';
import { ThemeToggle } from './ui/theme-toggle';
import { Button } from './ui/button';

interface NavigationSidebarProps {
  stories: Story[];
  selectedStoryId: string | null;
  onSelectStory: (id: string | null) => void;
  onManageStories: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  stories,
  selectedStoryId,
  onSelectStory,
  onManageStories,
  isOpen = false,
  onClose
}) => {
  // Sort stories by last updated
  const sortedStories = [...stories].sort((a, b) => 
    b.lastUpdated.getTime() - a.lastUpdated.getTime()
  );

  return (
    <nav className={`w-80 h-screen bg-gradient-to-b from-slate-800 via-slate-850 to-slate-900 text-white flex flex-col fixed left-0 top-0 border-r border-slate-600/50 shadow-2xl z-40 transition-transform duration-300 ease-in-out ${
      isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
    }`}>
      <div className="p-6 flex justify-between items-center border-b border-white/20 bg-black/10">
        <h2 className="text-xl font-bold text-white drop-shadow-sm">Stories</h2>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button 
            variant="ghost"
            size="sm"
            onClick={onManageStories}
            className="text-white border-white/30 hover:bg-white/20 transition-all duration-200"
          >
            Manage
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {sortedStories.map(story => (
          <div
            key={story.id}
            className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
              selectedStoryId === story.id 
                ? 'bg-blue-600 shadow-lg animate-pulse' 
                : 'bg-white/5 hover:bg-white/10'
            }`}
            onClick={() => onSelectStory(story.id)}
          >
            <div>
              <h3 className="text-base font-medium mb-2">{story.title}</h3>
              <div className="flex justify-between text-xs text-white/60 mb-3">
                <span>
                  {story.sections.length} section{story.sections.length !== 1 ? 's' : ''}
                </span>
                <span>
                  Updated {formatDate(story.lastUpdated)}
                </span>
              </div>
            </div>
            {story.sections.length > 0 && (
              <div className="mt-3">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 transition-all duration-300 rounded-full"
                    style={{ width: `${calculateProgress(story)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}

        {stories.length === 0 && (
          <div className="text-center py-8 text-white/60">
            <p className="mb-4">No stories yet</p>
            <Button 
              onClick={onManageStories}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Create Your First Story
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

// Helper functions
const formatDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60));
      return `${minutes}m ago`;
    }
    return `${hours}h ago`;
  }
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
};

const calculateProgress = (story: Story): number => {
  if (story.sections.length === 0) return 0;
  const completedSections = story.sections.filter(
    section => section.content.trim().length > 0
  ).length;
  return Math.round((completedSections / story.sections.length) * 100);
};

export default NavigationSidebar;