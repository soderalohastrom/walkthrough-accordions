import React, { useState, useEffect, useRef } from 'react';
import type { Story } from '../types/Story';
import AccordionSection from './AccordionSection';
import { Button } from './ui/button';
import { PlusIcon } from '@radix-ui/react-icons';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface StoryViewProps {
  story: Story;
  onUpdate: (story: Story) => void;
}

const StoryView: React.FC<StoryViewProps> = ({ story, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [peekSection, setPeekSection] = useState<string | null>(null);
  const [focusedSectionIndex, setFocusedSectionIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle scroll for peek effect with improved detection
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const sections = container.getElementsByClassName('accordion-section');
    const containerRect = container.getBoundingClientRect();
    const viewportCenter = containerRect.top + containerRect.height / 2;
    const viewportThreshold = containerRect.height * 0.3; // 30% of viewport

    let peekCandidate: Element | null = null;
    let minDistance = Infinity;

    Array.from(sections).forEach((section) => {
      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const distance = Math.abs(sectionCenter - viewportCenter);
      
      // Only consider sections that are closed and partially visible
      if (section.id !== activeSection && 
          rect.top < containerRect.bottom - 50 && 
          rect.bottom > containerRect.top + 50 &&
          distance < viewportThreshold) {
        if (distance < minDistance) {
          minDistance = distance;
          peekCandidate = section;
        }
      }
    });

    setPeekSection(peekCandidate?.id || null);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (editMode) return; // Don't handle keyboard nav in edit mode

    switch (e.key) {
      case 'ArrowDown':
      case 'j':
        e.preventDefault();
        setFocusedSectionIndex(prev => 
          Math.min(prev + 1, story.sections.length - 1)
        );
        break;
      case 'ArrowUp':
      case 'k':
        e.preventDefault();
        setFocusedSectionIndex(prev => Math.max(prev - 1, 0));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (story.sections[focusedSectionIndex]) {
          const sectionId = story.sections[focusedSectionIndex].id;
          setActiveSection(activeSection === sectionId ? null : sectionId);
        }
        break;
      case 'Escape':
        setActiveSection(null);
        break;
    }
  };

  // Scroll focused section into view
  useEffect(() => {
    if (containerRef.current && story.sections[focusedSectionIndex]) {
      const sectionElement = containerRef.current.querySelector(
        `#${story.sections[focusedSectionIndex].id}`
      );
      if (sectionElement) {
        sectionElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    }
  }, [focusedSectionIndex, story.sections]);

  const handleAddSection = () => {
    const newSection = {
      id: Date.now().toString(),
      title: 'New Section',
      content: '',
      contentType: 'text' as const,
    };

    onUpdate({
      ...story,
      sections: [...story.sections, newSection],
      lastUpdated: new Date(),
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <Card className={`mb-6 transition-all duration-300 ${
        editMode ? 'ring-2 ring-orange-500/50 bg-orange-50/10 dark:bg-orange-950/20' : 'bg-card'
      }`}>
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between space-y-2 md:space-y-0 pb-2">
          <div className="flex items-center gap-3">
            <CardTitle className="text-xl md:text-2xl font-bold">{story.title}</CardTitle>
            {editMode && (
              <div className="flex items-center gap-2 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 rounded-full">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-orange-700 dark:text-orange-300">EDITING</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant={editMode ? "secondary" : "outline"}
              onClick={() => setEditMode(!editMode)}
              className={editMode ? "bg-orange-200 hover:bg-orange-300 text-orange-900 dark:bg-orange-800 dark:hover:bg-orange-700 dark:text-orange-100" : ""}
            >
              {editMode ? "✓ Done Editing" : "✏️ Edit Story"}
            </Button>
            {editMode && (
              <Button onClick={handleAddSection} className="bg-green-600 hover:bg-green-700">
                <PlusIcon className="mr-2 h-4 w-4" />
                Add Section
              </Button>
            )}
            {!editMode && (
              <div className="text-xs text-muted-foreground hidden md:block bg-muted/50 px-2 py-1 rounded">
                Press ↑/↓ or j/k to navigate, Enter/Space to toggle, Esc to close
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Last updated: {story.lastUpdated.toLocaleDateString()}
          </p>
        </CardContent>
      </Card>

      <div 
        ref={containerRef}
        className="space-y-4 relative focus:outline-none"
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        style={{ perspective: '1000px' }}
      >
        {story.sections.map((section, index) => (
          <div
            key={section.id}
            id={section.id}
            className="accordion-section"
          >
            <AccordionSection
              title={section.title}
              content={section.content}
              contentType={section.contentType}
              anchorName={section.id}
              isOpen={activeSection === section.id}
              isPeek={peekSection === section.id}
              isFocused={focusedSectionIndex === index}
              editMode={editMode}
              onToggle={() => setActiveSection(
                activeSection === section.id ? null : section.id
              )}
              onTitleChange={(newTitle) => {
                const updatedSections = story.sections.map(s =>
                  s.id === section.id ? { ...s, title: newTitle } : s
                );
                onUpdate({
                  ...story,
                  sections: updatedSections,
                  lastUpdated: new Date(),
                });
              }}
              onContentChange={(newContent) => {
                const updatedSections = story.sections.map(s =>
                  s.id === section.id ? { ...s, content: newContent } : s
                );
                onUpdate({
                  ...story,
                  sections: updatedSections,
                  lastUpdated: new Date(),
                });
              }}
              onContentTypeChange={(newType) => {
                const updatedSections = story.sections.map(s =>
                  s.id === section.id ? { ...s, contentType: newType } : s
                );
                onUpdate({
                  ...story,
                  sections: updatedSections,
                  lastUpdated: new Date(),
                });
              }}
              onRemove={() => {
                const updatedSections = story.sections.filter(
                  s => s.id !== section.id
                );
                onUpdate({
                  ...story,
                  sections: updatedSections,
                  lastUpdated: new Date(),
                });
                if (activeSection === section.id) {
                  setActiveSection(null);
                }
              }}
            />
          </div>
        ))}

        {story.sections.length === 0 && (
          <Card className="p-6 text-center">
            <CardContent>
              <p className="text-muted-foreground mb-4">
                This story has no sections yet.
              </p>
              {editMode && (
                <Button onClick={handleAddSection}>
                  <PlusIcon className="mr-2 h-4 w-4" />
                  Add Your First Section
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StoryView;