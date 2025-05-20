import React from 'react';
import type { Story } from '../types/Story';
import './NavigationSidebar.css';

interface NavigationSidebarProps {
  stories: Story[];
  selectedStoryId: string | null;
  onSelectStory: (id: string | null) => void;
  onManageStories: () => void;
}

const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  stories,
  selectedStoryId,
  onSelectStory,
  onManageStories
}) => {
  // Sort stories by last updated
  const sortedStories = [...stories].sort((a, b) => 
    b.lastUpdated.getTime() - a.lastUpdated.getTime()
  );

  return (
    <nav className="navigation-sidebar">
      <div className="sidebar-header">
        <h2>Stories</h2>
        <button 
          className="manage-stories-btn"
          onClick={onManageStories}
        >
          Manage
        </button>
      </div>

      <div className="stories-list">
        {sortedStories.map(story => (
          <div
            key={story.id}
            className={`story-item ${selectedStoryId === story.id ? 'active' : ''}`}
            onClick={() => onSelectStory(story.id)}
          >
            <div className="story-info">
              <h3>{story.title}</h3>
              <div className="story-meta">
                <span className="section-count">
                  {story.sections.length} section{story.sections.length !== 1 ? 's' : ''}
                </span>
                <span className="last-updated">
                  Updated {formatDate(story.lastUpdated)}
                </span>
              </div>
            </div>
            <div className="progress-indicator">
              {story.sections.length > 0 && (
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${calculateProgress(story)}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}

        {stories.length === 0 && (
          <div className="empty-stories">
            <p>No stories yet</p>
            <button onClick={onManageStories}>
              Create Your First Story
            </button>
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