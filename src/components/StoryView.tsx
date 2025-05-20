import React, { useState } from 'react';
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

  // Handle scroll for peek effect
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const sections = container.getElementsByClassName('accordion-section');
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.top + containerRect.height / 2;

    let closestSection: Element | null = null;
    let minDistance = Infinity;

    Array.from(sections).forEach((section) => {
      const rect = section.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - containerCenter);
      if (distance < minDistance && section.id !== activeSection) {
        minDistance = distance;
        closestSection = section;
      }
    });

    setPeekSection(closestSection?.id || null);
  };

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
    <div className="max-w-4xl mx-auto p-6">
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold">{story.title}</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant={editMode ? "secondary" : "outline"}
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? "Done Editing" : "Edit Story"}
            </Button>
            {editMode && (
              <Button onClick={handleAddSection}>
                <PlusIcon className="mr-2 h-4 w-4" />
                Add Section
              </Button>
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
        className="space-y-4 relative"
        onScroll={handleScroll}
        style={{ perspective: '1000px' }}
      >
        {story.sections.map((section) => (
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