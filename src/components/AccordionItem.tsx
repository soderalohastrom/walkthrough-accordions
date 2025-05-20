import React, { useState, useEffect, useRef } from 'react';
import type { ContentType } from '../types/Story';
import './AccordionItem.css';
import { 
  Card, 
  CardHeader, 
  CardContent 
} from './ui/card';
import { 
  Accordion, 
  AccordionItem as ShadcnAccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from './ui/accordion';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from './ui/select';
import { 
  PencilIcon, 
  TrashIcon, 
  LinkIcon, 
  ImageIcon, 
  VideoIcon, 
  FileTextIcon,
  ChevronDownIcon
} from '@radix-ui/react-icons';

interface AccordionItemProps {
  title: string;
  content: string;
  contentType: ContentType;
  anchorName?: string;
  isOpen: boolean;
  isPeek: boolean;
  editMode?: boolean;
  onToggle: () => void;
  onTitleChange?: (newTitle: string) => void;
  onContentChange?: (newContent: string) => void;
  onContentTypeChange?: (newType: ContentType) => void;
  onRemove?: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  content,
  contentType,
  anchorName,
  isOpen,
  isPeek,
  editMode = false,
  onToggle,
  onTitleChange,
  onContentChange,
  onContentTypeChange,
  onRemove,
}) => {
  const [editedTitle, setEditedTitle] = useState(title);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [editedContent, setEditedContent] = useState(content);
  const [editedContentType, setEditedContentType] = useState(contentType);
  const [showContentEditor, setShowContentEditor] = useState(false);
  const [accordionValue, setAccordionValue] = useState(isOpen ? anchorName || 'item' : '');
  
  const titleInputRef = useRef<HTMLInputElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const contentEditorRef = useRef<HTMLDivElement>(null);
  
  // Handle accordion state changes
  useEffect(() => {
    setAccordionValue(isOpen ? anchorName || 'item' : '');
  }, [isOpen, anchorName]);

  // Reset states when props change
  useEffect(() => {
    setEditedTitle(title);
    setEditedContent(content);
    setEditedContentType(contentType);
  }, [title, content, contentType]);

  // Handle accordion value change
  const handleAccordionChange = (value: string) => {
    // Only trigger onToggle if not in edit mode
    if (!editMode) {
      onToggle();
    }
  };

  // Save content changes
  const handleContentSave = () => {
    if (editedContent !== content) {
      onContentChange?.(editedContent);
    }
    if (editedContentType !== contentType) {
      onContentTypeChange?.(editedContentType);
    }
  };

  // Auto-save content when type changes
  useEffect(() => {
    if (editMode && showContentEditor) {
      handleContentSave();
    }
  }, [editedContentType]);

  const getContentTypeName = (type: ContentType): string => {
    switch (type) {
      case 'text': return 'Text Content';
      case 'image': return 'Image URL';
      case 'youtube': return 'YouTube Video';
      case 'webpage': return 'Web Page URL';
      default: return 'Content';
    }
  };

  const getContentTypeIcon = (type: ContentType) => {
    switch (type) {
      case 'text': return <FileTextIcon className="h-4 w-4" />;
      case 'image': return <ImageIcon className="h-4 w-4" />;
      case 'youtube': return <VideoIcon className="h-4 w-4" />;
      case 'webpage': return <LinkIcon className="h-4 w-4" />;
      default: return <FileTextIcon className="h-4 w-4" />;
    }
  };

  const getContentPlaceholder = (type: ContentType): string => {
    switch (type) {
      case 'text': return 'Enter your content here...';
      case 'image': return 'Enter image URL (e.g., https://example.com/image.jpg)';
      case 'youtube': return 'Enter YouTube video ID (e.g., dQw4w9WgXcQ)';
      case 'webpage': return 'Enter webpage URL (e.g., https://example.com)';
      default: return 'Enter content...';
    }
  };

  const renderContentPreview = () => {
    if (!editMode || !showContentEditor) return null;

    switch (editedContentType) {
      case 'image':
        return editedContent ? (
          <div className="mt-4 rounded-md overflow-hidden bg-muted">
            <img src={editedContent} alt="Preview" className="max-w-full h-auto" />
          </div>
        ) : null;
      case 'youtube':
        return editedContent ? (
          <div className="mt-4 rounded-md overflow-hidden aspect-video bg-muted">
            <img 
              src={`https://img.youtube.com/vi/${editedContent}/hqdefault.jpg`}
              alt="YouTube thumbnail"
              className="w-full h-auto"
            />
          </div>
        ) : null;
      case 'webpage':
        return editedContent ? (
          <div className="mt-4 rounded-md overflow-hidden aspect-video bg-muted">
            <iframe 
              src={editedContent}
              title="Page preview"
              sandbox="allow-scripts"
              className="w-full h-full border-0"
              onError={() => setIframeError(true)}
            />
            {iframeError && (
              <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
                <p className="text-sm text-muted-foreground">Unable to load preview</p>
              </div>
            )}
          </div>
        ) : null;
      default:
        return null;
    }
  };

  const renderContentEditor = () => {
    if (!editMode || !showContentEditor) return null;

    return (
      <div className="space-y-4 p-4" ref={contentEditorRef}>
        <div className="space-y-2">
          <label className="text-sm font-medium">Content Type</label>
          <Select value={editedContentType} onValueChange={(value) => setEditedContentType(value as ContentType)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select content type" />
            </SelectTrigger>
            <SelectContent>
              {(['text', 'image', 'youtube', 'webpage'] as ContentType[]).map(type => (
                <SelectItem key={type} value={type}>
                  <div className="flex items-center gap-2">
                    {getContentTypeIcon(type)}
                    <span>{getContentTypeName(type)}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{getContentTypeName(editedContentType)}</label>
          {editedContentType === 'text' ? (
            <Textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onBlur={handleContentSave}
              placeholder={getContentPlaceholder(editedContentType)}
              className="min-h-[150px]"
            />
          ) : (
            <div className="space-y-2">
              <input
                type="url"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                onBlur={handleContentSave}
                placeholder={getContentPlaceholder(editedContentType)}
              />
              {editedContent && (
                <Button 
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(
                    editedContentType === 'youtube' 
                      ? `https://www.youtube.com/watch?v=${editedContent}` 
                      : editedContent, 
                    '_blank'
                  )}
                  className="flex items-center gap-1"
                >
                  <LinkIcon className="h-3 w-3" />
                  <span>Preview in new tab</span>
                </Button>
              )}
            </div>
          )}
        </div>

        {renderContentPreview()}

        <div className="bg-muted p-3 rounded-md">
          <h4 className="text-sm font-medium flex items-center gap-1 mb-1">
            {getContentTypeIcon(editedContentType)}
            <span>Tips for {getContentTypeName(editedContentType)}</span>
          </h4>
          <p className="text-xs text-muted-foreground">
            {editedContentType === 'text' && (
              'Add your main content here. Use clear and concise language.'
            )}
            {editedContentType === 'image' && (
              'Enter a direct link to an image. The URL should end with .jpg, .png, .gif, etc.'
            )}
            {editedContentType === 'youtube' && (
              'Enter just the video ID (e.g., "dQw4w9WgXcQ" from "youtube.com/watch?v=dQw4w9WgXcQ")'
            )}
            {editedContentType === 'webpage' && (
              'Enter the full URL including "https://". Note: Some websites may not allow embedding.'
            )}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={itemRef}
      className={`accordion-item ${isOpen ? 'open' : ''} ${isPeek ? 'peek' : ''} ${editMode ? 'edit-mode' : ''}`}
      id={anchorName}
    >
      <div className="accordion-header">
        <div className="header-main" onClick={() => !editMode && onToggle()}>
          {editMode ? (
            <div className="title-edit-container" onClick={e => e.stopPropagation()}>
              {isEditingTitle ? (
                <div className="title-edit-controls">
                  <input
                    ref={titleInputRef}
                    className="title-input"
                    value={editedTitle}
                    onChange={e => setEditedTitle(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        onTitleChange?.(editedTitle);
                        setIsEditingTitle(false);
                      } else if (e.key === 'Escape') {
                        setEditedTitle(title);
                        setIsEditingTitle(false);
                      }
                    }}
                    placeholder="Enter section title..."
                  />
                  <div className="edit-buttons">
                    <button 
                      className="save-button"
                      onClick={() => {
                        onTitleChange?.(editedTitle);
                        setIsEditingTitle(false);
                      }}
                    >
                      Save
                    </button>
                    <button 
                      className="cancel-button"
                      onClick={() => {
                        setEditedTitle(title);
                        setIsEditingTitle(false);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="title-display">
                  <h3>{title}</h3>

};

export default AccordionItem;