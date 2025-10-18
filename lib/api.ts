import { SearchResult } from '@/types';

export async function searchMovies(query: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=movie&limit=10`
    );
    const data = await response.json();
    
    return data.results.map((item: any) => ({
      id: `movie-${item.trackId}`,
      title: item.trackName,
      poster: item.artworkUrl100.replace('100x100', '500x500'),
      type: 'movie' as const
    }));
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
}

export async function searchTVShows(query: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    
    return data.map((item: any) => ({
      id: `tv-${item.show.id}`,
      title: item.show.name,
      poster: item.show.image?.medium || item.show.image?.original || '/placeholder.png',
      type: 'tv' as const
    }));
  } catch (error) {
    console.error('Error searching TV shows:', error);
    return [];
  }
}

export async function searchAll(query: string): Promise<SearchResult[]> {
  const [movies, tvShows] = await Promise.all([
    searchMovies(query),
    searchTVShows(query)
  ]);
  
  return [...movies, ...tvShows];
}
