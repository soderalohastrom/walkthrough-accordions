import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import NavigationSidebar from './components/NavigationSidebar';
import StoryManager from './components/StoryManager';
import StoryView from './components/StoryView';
import { StorageProviderComponent as StorageProvider, useStorage } from './services/storage/StorageContext';
import { ThemeProvider } from './components/ui/theme-provider';
import { Button } from './components/ui/button';
import { HamburgerMenuIcon, Cross1Icon } from '@radix-ui/react-icons';

// Wrapper for StoryView to handle param extraction and story finding
function StoryViewWrapper() {
  const { id } = useParams();
  const { stories, saveStory, loading, error } = useStorage();

  if (loading) return <p>Loading story data...</p>;
  if (error) return <p>Error loading story data: {error.message}</p>;

  const story = stories.find(s => s.id === id);

  if (!story) {
    return <p>Story not found.</p>;
  }
  return <StoryView story={story} onUpdate={saveStory} />;
}

function AppContent() {
  const navigate = useNavigate();
  const { stories, loading, error } = useStorage();
  const [selectedStoryId, setSelectedStoryId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelectStory = (id) => {
    setSelectedStoryId(id);
    setSidebarOpen(false); // Close sidebar on mobile when story is selected
    if (id) {
      navigate(`/story/${id}`);
    } else {
      // If id is null (e.g. story deleted), navigate to manager
      navigate('/');
    }
  };

  const handleManageStories = () => {
    setSelectedStoryId(null); // Clear selection
    setSidebarOpen(false); // Close sidebar on mobile
    navigate('/'); 
  };

  if (loading) return <p>Loading application data...</p>;
  if (error) return <p>Error loading application data: {error.message}</p>;

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="md:hidden bg-background border-b border-border p-4 flex items-center justify-between sticky top-0 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? (
            <Cross1Icon className="h-5 w-5" />
          ) : (
            <HamburgerMenuIcon className="h-5 w-5" />
          )}
        </Button>
        <h1 className="text-lg font-semibold">Walkthrough Stories</h1>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <NavigationSidebar
        stories={stories || []} // Ensure stories is an array
        selectedStoryId={selectedStoryId}
        onSelectStory={handleSelectStory}
        onManageStories={handleManageStories}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="md:ml-80 min-h-screen bg-background text-foreground">
        <Routes>
          <Route 
            path="/" 
            element={<StoryManager onSelectStory={handleSelectStory} />} 
          />
          <Route 
            path="/story/:id" 
            element={<StoryViewWrapper />} 
          />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <StorageProvider>
          <AppContent />
        </StorageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
