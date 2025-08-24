import React, { useState, useEffect } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './ui/accordion';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { 
  Pencil1Icon, 
  TrashIcon, 
  Link1Icon, 
  ImageIcon, 
  VideoIcon, 
  FileTextIcon 
} from '@radix-ui/react-icons';
import type { ContentType } from '../types/Story';
import MarkdownRenderer from './MarkdownRenderer';

interface AccordionSectionProps {
  title: string;
  content: string;
  contentType: ContentType;
  anchorName?: string;
  isOpen: boolean;
  isPeek: boolean;
  isFocused?: boolean;
  editMode?: boolean;
  onToggle: () => void;
  onTitleChange?: (newTitle: string) => void;
  onContentChange?: (newContent: string) => void;
  onContentTypeChange?: (newType: ContentType) => void;
  onRemove?: () => void;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  content,
  contentType,
  anchorName,
  isOpen,
  isPeek,
  isFocused = false,
  editMode = false,
  onToggle,
  onTitleChange,
  onContentChange,
  onContentTypeChange,
  onRemove,
}) => {
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedContent, setEditedContent] = useState(content);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  useEffect(() => {
    setEditedTitle(title);
    setEditedContent(content);
  }, [title, content]);

  const handleContentTypeChange = (value: string) => {
    onContentTypeChange?.(value as ContentType);
  };

  const getContentTypeIcon = (type: ContentType) => {
    switch (type) {
      case 'text': return <FileTextIcon className="h-4 w-4" />;
      case 'image': return <ImageIcon className="h-4 w-4" />;
      case 'youtube': return <VideoIcon className="h-4 w-4" />;
      case 'webpage': return <Link1Icon className="h-4 w-4" />;
    }
  };

  const renderContentPreview = () => {
    if (!editMode) {
      switch (contentType) {
        case 'text':
          return <MarkdownRenderer content={content} />;
        case 'image':
          return (
            <div className="relative w-full aspect-video bg-muted rounded-lg overflow-hidden">
              <img src={content} alt={title} className="object-cover w-full h-full" />
            </div>
          );
        case 'youtube':
          return (
            <div className="relative w-full aspect-video rounded-lg overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${content}`}
                title={title}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              />
            </div>
          );
        case 'webpage':
          return (
            <div className="relative w-full aspect-video rounded-lg overflow-hidden">
              <iframe
                src={content}
                title={title}
                className="absolute inset-0 w-full h-full"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          );
      }
    }
    return null;
  };

  const renderPeekPreview = () => {
    if (!isPeek || isOpen || !content) return null;
    
    // Get first 2-3 lines of content for peek preview
    const getPreviewText = () => {
      if (contentType === 'text') {
        const lines = content.split('\n').filter(line => line.trim());
        const previewLines = lines.slice(0, 2);
        return previewLines.join(' ').substring(0, 120) + (content.length > 120 ? '...' : '');
      }
      return `${contentType.charAt(0).toUpperCase() + contentType.slice(1)} content available`;
    };

    return (
      <div className="px-4 md:px-6 py-2 border-t border-border/50 bg-muted/30 transition-all duration-200">
        <p className="text-xs text-muted-foreground italic">
          {getPreviewText()}
        </p>
      </div>
    );
  };

  const renderEditForm = () => {
    if (!editMode) return null;

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Select value={contentType} onValueChange={handleContentTypeChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="text">
                <div className="flex items-center gap-2">
                  <FileTextIcon className="h-4 w-4" />
                  <span>Text Content</span>
                </div>
              </SelectItem>
              <SelectItem value="image">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" />
                  <span>Image URL</span>
                </div>
              </SelectItem>
              <SelectItem value="youtube">
                <div className="flex items-center gap-2">
                  <VideoIcon className="h-4 w-4" />
                  <span>YouTube Video</span>
                </div>
              </SelectItem>
              <SelectItem value="webpage">
                <div className="flex items-center gap-2">
                  <Link1Icon className="h-4 w-4" />
                  <span>Web Page</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {contentType === 'text' ? (
          <div className="space-y-3">
            <Textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onBlur={() => onContentChange?.(editedContent)}
              placeholder="Enter your content here (Markdown supported)..."
              className="min-h-[200px] font-mono text-sm"
            />
            {editedContent && (
              <div className="border rounded-md p-3 bg-muted/10">
                <div className="text-xs text-muted-foreground mb-2 font-medium">Preview:</div>
                <MarkdownRenderer content={editedContent} />
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="url"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onBlur={() => onContentChange?.(editedContent)}
              placeholder={
                contentType === 'image' ? 'Enter image URL...' :
                contentType === 'youtube' ? 'Enter YouTube video ID...' :
                'Enter webpage URL...'
              }
              className="w-full px-3 py-2 border rounded-md"
            />
            {editedContent && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(
                  contentType === 'youtube' 
                    ? `https://www.youtube.com/watch?v=${editedContent}`
                    : editedContent,
                  '_blank'
                )}
              >
                Preview in new tab
              </Button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card
      className={`mb-4 transition-all duration-300 ${
        isPeek && !isOpen ? 'transform scale-[1.02] shadow-lg ring-2 ring-primary/20 bg-accent/5' : ''
      } ${isOpen ? 'shadow-md' : 'hover:shadow-sm'} ${
        isFocused ? 'ring-2 ring-blue-500/50 bg-blue-50/50 dark:bg-blue-950/20' : ''
      } ${
        editMode ? 'border-2 border-dashed border-orange-300 dark:border-orange-700 bg-orange-50/5 dark:bg-orange-950/10' : ''
      }`}
    >
      <Accordion type="single" collapsible value={isOpen ? (anchorName || title) : ""} onValueChange={() => onToggle()}>
        <AccordionItem value={anchorName || title} className="border-none">
          <CardHeader className="p-0">
            <div className="flex items-center justify-between px-4 md:px-6 py-4">
              <div className="flex items-center gap-2 flex-1">
                {getContentTypeIcon(contentType)}
                {isEditingTitle ? (
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    onBlur={() => {
                      onTitleChange?.(editedTitle);
                      setIsEditingTitle(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        onTitleChange?.(editedTitle);
                        setIsEditingTitle(false);
                      } else if (e.key === 'Escape') {
                        setEditedTitle(title);
                        setIsEditingTitle(false);
                      }
                    }}
                    className="flex-1 px-2 py-1 text-sm border rounded-md"
                    autoFocus
                  />
                ) : (
                  <AccordionTrigger className="hover:no-underline">
                    <span className="text-left font-medium">{title}</span>
                  </AccordionTrigger>
                )}
              </div>
              {editMode && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsEditingTitle(true);
                    }}
                  >
                    <Pencil1Icon className="h-4 w-4" />
                  </Button>
                  {onRemove && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove();
                      }}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardHeader>
          {renderPeekPreview()}
          <AccordionContent>
            <CardContent>
              {editMode ? renderEditForm() : renderContentPreview()}
            </CardContent>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
};

export default AccordionSection;