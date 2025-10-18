export type MediaType = 'movie' | 'tv';

export type Category = 'watched' | 'currently-watching' | 'planning-to-watch' | 'dropped';

export interface MediaItem {
  id: string;
  title: string;
  poster: string;
  type: MediaType;
  category: Category;
  score?: number;
  notes?: string;
}

export interface SearchResult {
  id: string;
  title: string;
  poster: string;
  type: MediaType;
}
