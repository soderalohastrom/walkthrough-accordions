import React, { useState, useEffect, useRef } from 'react';
import type { ContentType } from '../types/Story';
import { 
  Card, 
  CardHeader, 
  CardContent 
} from './ui/card';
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
  Pencil1Icon, 
  TrashIcon, 
  Link1Icon, 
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
  
  const titleInputRef = useRef<HTMLInputElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const contentEditorRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  // Reset states when props change
  useEffect(() => {
    setEditedTitle(title);
    setEditedContent(content);
    setEditedContentType(contentType);
  }, [title, content, contentType]);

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
      case 'webpage': return <Link1Icon className="h-4 w-4" />;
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
          <div className="mt-4 rounded-md overflow-hidden bg-gray-100">
            <img src={editedContent} alt="Preview" className="max-w-full h-auto" />
          </div>
        ) : null;
      case 'youtube':
        return editedContent ? (
          <div className="mt-4 rounded-md overflow-hidden aspect-video bg-gray-100">
            <img 
              src={`https://img.youtube.com/vi/${editedContent}/hqdefault.jpg`}
              alt="YouTube thumbnail"
              className="w-full h-auto"
            />
          </div>
        ) : null;
      case 'webpage':
        return editedContent ? (
          <div className="mt-4 rounded-md overflow-hidden aspect-video bg-gray-100">
            <iframe 
              src={editedContent}
              title="Page preview"
              sandbox="allow-scripts"
              className="w-full h-full border-0"
              onError={() => setIframeError(true)}
            />
            {iframeError && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100/80">
                <p className="text-sm text-gray-500">Unable to load preview</p>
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
          <Select 
            value={editedContentType} 
            onValueChange={(value) => setEditedContentType(value as ContentType)}
          >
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <Link1Icon className="h-3 w-3" />
                  <span>Preview in new tab</span>
                </Button>
              )}
            </div>
          )}
        </div>

        {renderContentPreview()}

        <div className="bg-gray-100 p-3 rounded-md">
          <h4 className="text-sm font-medium flex items-center gap-1 mb-1">
            {getContentTypeIcon(editedContentType)}
            <span>Tips for {getContentTypeName(editedContentType)}</span>
          </h4>
          <p className="text-xs text-gray-500">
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

  const renderContentDisplay = () => {
    if (editMode && showContentEditor) {
      return renderContentEditor();
    } else {
      switch (contentType) {
        case 'text':
          return <p className="text-sm whitespace-pre-wrap">{content}</p>;
        case 'image':
          return (
            <div className="relative rounded-md overflow-hidden">
              <img src={content} alt={title} className="w-full h-auto" />
            </div>
          );
        case 'youtube':
          return (
            <div className="relative aspect-video rounded-md overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${content}`}
                title={title}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
              />
            </div>
          );
        case 'webpage':
          return (
            <div className="relative aspect-video rounded-md overflow-hidden">
              <iframe
                src={content}
                title={title}
                className="absolute inset-0 w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          );
        default:
          return <p className="text-sm">{content}</p>;
      }
    }
  };

  return (
    <Card
      ref={itemRef}
      className={`mb-4 transition-all duration-300 ${
        isPeek && !isOpen ? 'transform translate-y-1 shadow-lg bg-gray-50' : ''
      } ${editMode ? 'border-blue-500' : ''}`}
      id={anchorName}
      tabIndex={0}
      role="button"
      aria-expanded={isOpen}
      aria-labelledby={`${anchorName}-header`}
      onKeyDown={handleKeyDown}
    >
      <CardHeader className="px-4 py-3">
        <div className="flex justify-between items-center gap-2">
          <div className="flex-1">
            {editMode ? (
              <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                {isEditingTitle ? (
                  <div className="w-full flex gap-2">
                    <input
                      ref={titleInputRef}
                      className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                      autoFocus
                    />
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        variant="default"
                        className="h-8"
                        onClick={() => {
                          onTitleChange?.(editedTitle);
                          setIsEditingTitle(false);
                        }}
                      >
                        Save
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="h-8"
                        onClick={() => {
                          setEditedTitle(title);
                          setIsEditingTitle(false);
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      {getContentTypeIcon(contentType)}
                      <h3 id={`${anchorName}-header`} className="text-base font-medium">{title}</h3>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="flex items-center gap-1 h-8"
                      onClick={() => setIsEditingTitle(true)}
                    >
                      <Pencil1Icon className="h-3 w-3" />
                      <span className="text-xs">Edit Title</span>
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 cursor-pointer" onClick={onToggle}>
                {getContentTypeIcon(contentType)}
                <h3 className="text-base font-medium">{title}</h3>
                <ChevronDownIcon 
                  className={`h-4 w-4 text-gray-500 transition-transform ml-auto ${isOpen ? 'rotate-180' : ''}`}
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {editMode && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-1 h-8"
                  onClick={() => setShowContentEditor(!showContentEditor)}
                >
                  {showContentEditor ? (
                    <span className="text-xs">Hide Editor</span>
                  ) : (
                    <>
                      {getContentTypeIcon(contentType)}
                      <span className="text-xs">Edit Content</span>
                    </>
                  )}
                </Button>
                {onRemove && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500"
                    onClick={onRemove}
                  >
                    <TrashIcon className="h-4 w-4" />
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent 
        className={`px-4 pb-4 ${
          (!isOpen && !editMode) || (!showContentEditor && editMode) ? 'hidden' : ''
        }`}
      >
        {renderContentDisplay()}
      </CardContent>
    </Card>
  );
};

export default AccordionItem;