import type { ContentType } from '../types/Story';

/**
 * Normalizes and validates YouTube video URLs/IDs
 * @param input User input string (could be full URL or just video ID)
 * @returns Cleaned video ID or empty string if invalid
 */
export function normalizeYoutubeId(input: string): string {
  if (!input) return '';

  // Regular expressions for different YouTube URL formats
  const regexps = [
    /^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=([^&]+)/i,
    /^https?:\/\/(?:www\.)?youtube\.com\/embed\/([^?]+)/i,
    /^https?:\/\/youtu\.be\/([^?]+)/i,
    /^([a-zA-Z0-9_-]{11})$/  // Raw video ID (11 characters)
  ];

  // Try each regex pattern
  for (const regex of regexps) {
    const match = input.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  }

  return input; // Return as-is if no patterns match
}

/**
 * Validates an image URL
 * @param url URL to validate
 * @returns Boolean indicating if URL is likely a valid image
 */
export function isValidImageUrl(url: string): boolean {
  if (!url) return false;
  
  // Basic URL validation
  try {
    new URL(url);
  } catch {
    return false;
  }

  // Check for common image extensions
  const imageExtensions = /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i;
  return imageExtensions.test(url);
}

/**
 * Validates a general web URL
 * @param url URL to validate
 * @returns Boolean indicating if URL is valid
 */
export function isValidWebUrl(url: string): boolean {
  if (!url) return false;
  
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get content type icon component name based on content type
 * @param type ContentType
 * @returns Icon component name from Radix Icons
 */
export function getContentTypeIconName(type: ContentType): string {
  switch (type) {
    case 'text': return 'FileTextIcon';
    case 'image': return 'ImageIcon';
    case 'youtube': return 'VideoIcon';
    case 'webpage': return 'LinkIcon';
    default: return 'FileTextIcon';
  }
}

/**
 * Get help text for content types
 * @param type ContentType
 * @returns Help text string
 */
export function getContentTypeHelpText(type: ContentType): string {
  switch (type) {
    case 'text':
      return 'Add your main content here. Use clear and concise language.';
    case 'image':
      return 'Enter a direct link to an image. The URL should end with .jpg, .png, .gif, etc.';
    case 'youtube':
      return 'Enter a YouTube video URL or just the video ID (the 11-character code from the URL).';
    case 'webpage':
      return 'Enter the full URL including "https://". Note: Some websites may not allow embedding.';
    default:
      return '';
  }
}

/**
 * Get placeholder text for different content types
 * @param type ContentType
 * @returns Placeholder text
 */
export function getContentTypePlaceholder(type: ContentType): string {
  switch (type) {
    case 'text': 
      return 'Enter your content here...';
    case 'image': 
      return 'Enter image URL (e.g., https://example.com/image.jpg)';
    case 'youtube': 
      return 'Enter YouTube URL or video ID';
    case 'webpage': 
      return 'Enter webpage URL (e.g., https://example.com)';
    default: 
      return 'Enter content...';
  }
}