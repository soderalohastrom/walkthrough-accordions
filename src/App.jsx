import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import NavigationSidebar from './components/NavigationSidebar';
import StoryManager from './components/StoryManager';
import StoryView from './components/StoryView';
import { StorageProviderComponent as StorageProvider, useStorage } from './services/storage/StorageContext';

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

  const handleSelectStory = (id) => {
    setSelectedStoryId(id);
    if (id) {
      navigate(`/story/${id}`);
    } else {
      // If id is null (e.g. story deleted), navigate to manager
      navigate('/');
    }
  };

  const handleManageStories = () => {
    setSelectedStoryId(null); // Clear selection
    navigate('/'); 
  };

  if (loading) return <p>Loading application data...</p>;
  if (error) return <p>Error loading application data: {error.message}</p>;

  return (
    <div className="app">
      <NavigationSidebar
        stories={stories || []} // Ensure stories is an array
        selectedStoryId={selectedStoryId}
        onSelectStory={handleSelectStory}
        onManageStories={handleManageStories}
      />
      <div className="main-content">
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
      <StorageProvider>
        <AppContent />
      </StorageProvider>
    </BrowserRouter>
  );
}

export default App;
