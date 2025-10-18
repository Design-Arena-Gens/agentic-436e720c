import { Search, Upload, Download, Plus } from 'lucide-react';
import { Category, MediaType, SearchResult } from '@/types';

interface SidebarProps {
  collapsed: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResult[];
  isSearching: boolean;
  onAddFromSearch: (result: SearchResult, category: Category) => void;
  manualEntry: { title: string; poster: string; type: MediaType };
  setManualEntry: (entry: { title: string; poster: string; type: MediaType }) => void;
  onManualAdd: (category: Category) => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Sidebar({
  collapsed,
  searchQuery,
  setSearchQuery,
  searchResults,
  isSearching,
  onAddFromSearch,
  manualEntry,
  setManualEntry,
  onManualAdd,
  onExport,
  onImport,
}: SidebarProps) {
  if (collapsed) return null;

  return (
    <aside className="fixed left-0 top-0 h-screen w-80 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 overflow-y-auto z-40">
      <h1 className="text-2xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Watchlist
      </h1>

      <div className="space-y-6">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4">
          <h2 className="text-sm font-semibold mb-3 text-gray-300">Search</h2>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search movies & TV shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          {isSearching && (
            <div className="mt-3 text-sm text-gray-400">Searching...</div>
          )}

          {searchResults.length > 0 && (
            <div className="mt-3 space-y-2 max-h-60 overflow-y-auto">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="bg-black/30 border border-white/10 rounded-lg p-2 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={result.poster}
                      alt={result.title}
                      className="w-10 h-14 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{result.title}</p>
                      <p className="text-xs text-gray-400 capitalize">{result.type}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {(['watched', 'currently-watching', 'planning-to-watch', 'dropped'] as Category[]).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => onAddFromSearch(result, cat)}
                        className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded transition-colors"
                      >
                        {cat === 'currently-watching' ? 'Watching' : cat === 'planning-to-watch' ? 'Plan' : cat}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4">
          <h2 className="text-sm font-semibold mb-3 text-gray-300">Manual Entry</h2>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Title"
              value={manualEntry.title}
              onChange={(e) => setManualEntry({ ...manualEntry, title: e.target.value })}
              className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            <input
              type="text"
              placeholder="Poster URL (optional)"
              value={manualEntry.poster}
              onChange={(e) => setManualEntry({ ...manualEntry, poster: e.target.value })}
              className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            <select
              value={manualEntry.type}
              onChange={(e) => setManualEntry({ ...manualEntry, type: e.target.value as MediaType })}
              className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
            >
              <option value="movie">Movie</option>
              <option value="tv">TV Show</option>
            </select>
            <div className="flex gap-1 flex-wrap">
              {(['watched', 'currently-watching', 'planning-to-watch', 'dropped'] as Category[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => onManualAdd(cat)}
                  className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded transition-colors flex items-center gap-1"
                >
                  <Plus size={12} />
                  {cat === 'currently-watching' ? 'Watching' : cat === 'planning-to-watch' ? 'Plan' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4">
          <h2 className="text-sm font-semibold mb-3 text-gray-300">Data</h2>
          <div className="flex gap-2">
            <button
              onClick={onExport}
              className="flex-1 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg px-3 py-2 text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Download size={16} />
              Export
            </button>
            <label className="flex-1 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg px-3 py-2 text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <Upload size={16} />
              Import
              <input
                type="file"
                accept=".json"
                onChange={onImport}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>
    </aside>
  );
}
