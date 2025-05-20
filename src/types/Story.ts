export type ContentType = 'text' | 'image' | 'youtube' | 'webpage';

export interface Story {
  id: string;
  title: string;
  lastUpdated: Date;
  sections: StorySection[];
}

export interface StorySection {
  id: string;
  title: string;
  content: string;
  contentType: ContentType;
  anchorName?: string;
}