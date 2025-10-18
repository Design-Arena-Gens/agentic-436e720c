import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { MediaItem, Category } from '@/types';
import MediaCard from './MediaCard';
import { useState } from 'react';

interface CategorySectionProps {
  category: { id: Category; title: string };
  items: MediaItem[];
  onItemClick: (item: MediaItem) => void;
}

export default function CategorySection({ category, items, onItemClick }: CategorySectionProps) {
  const { setNodeRef } = useDroppable({
    id: category.id,
  });

  const [filter, setFilter] = useState<'all' | 'movie' | 'tv'>('all');

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  return (
    <div
      ref={setNodeRef}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 min-h-96"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">{category.title}</h2>
        <div className="flex gap-1 bg-black/30 rounded-lg p-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              filter === 'all' ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('movie')}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              filter === 'movie' ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            Movies
          </button>
          <button
            onClick={() => setFilter('tv')}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              filter === 'tv' ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            TV
          </button>
        </div>
      </div>

      <SortableContext items={filteredItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
        <div className="grid grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <MediaCard key={item.id} item={item} onClick={onItemClick} />
          ))}
        </div>
      </SortableContext>

      {filteredItems.length === 0 && (
        <div className="flex items-center justify-center h-64 text-gray-500 text-sm">
          Drop items here
        </div>
      )}
    </div>
  );
}
