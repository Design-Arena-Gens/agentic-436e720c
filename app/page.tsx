'use client';

import { useState, useEffect } from 'react';
import { DndContext, DragEndEvent, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { MediaItem, Category, MediaType, SearchResult } from '@/types';
import { sampleData } from '@/lib/sampleData';
import { searchAll } from '@/lib/api';
import Sidebar from '@/components/Sidebar';
import CategorySection from '@/components/CategorySection';
import MediaCard from '@/components/MediaCard';
import EditPanel from '@/components/EditPanel';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function Home() {
  const [items, setItems] = useState<MediaItem[]>(sampleData);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [manualEntry, setManualEntry] = useState({ title: '', poster: '', type: 'movie' as MediaType });
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim().length > 2) {
        setIsSearching(true);
        const results = await searchAll(searchQuery);
        setSearchResults(results);
        setIsSearching(false);
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeItem = items.find(item => item.id === active.id);
    if (!activeItem) return;

    const overCategory = over.id as Category;
    
    if (activeItem.category !== overCategory) {
      setItems(items.map(item => 
        item.id === active.id 
          ? { ...item, category: overCategory }
          : item
      ));
    }
  };

  const handleAddFromSearch = (result: SearchResult, category: Category) => {
    const newItem: MediaItem = {
      id: `${Date.now()}-${result.id}`,
      title: result.title,
      poster: result.poster,
      type: result.type,
      category: category,
    };
    setItems([...items, newItem]);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleManualAdd = (category: Category) => {
    if (!manualEntry.title.trim()) return;
    
    const newItem: MediaItem = {
      id: `manual-${Date.now()}`,
      title: manualEntry.title,
      poster: manualEntry.poster || '/placeholder.png',
      type: manualEntry.type,
      category: category,
    };
    setItems([...items, newItem]);
    setManualEntry({ title: '', poster: '', type: 'movie' });
  };

  const handleUpdateItem = (updatedItem: MediaItem) => {
    setItems(items.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ));
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    setEditingItem(null);
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `watchlist-${Date.now()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setItems(imported);
      } catch (error) {
        console.error('Error importing file:', error);
      }
    };
    reader.readAsText(file);
  };

  const categories: { id: Category; title: string }[] = [
    { id: 'currently-watching', title: 'Currently Watching' },
    { id: 'planning-to-watch', title: 'Planning to Watch' },
    { id: 'watched', title: 'Watched' },
    { id: 'dropped', title: 'Dropped' },
  ];

  const activeItem = activeId ? items.find(item => item.id === activeId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex h-screen overflow-hidden">
          <Sidebar
            collapsed={sidebarCollapsed}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            searchResults={searchResults}
            isSearching={isSearching}
            onAddFromSearch={handleAddFromSearch}
            manualEntry={manualEntry}
            setManualEntry={setManualEntry}
            onManualAdd={handleManualAdd}
            onExport={handleExport}
            onImport={handleImport}
          />

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`fixed top-4 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-2 hover:bg-white/20 transition-all ${
              sidebarCollapsed ? 'left-4' : 'left-[340px]'
            }`}
          >
            {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          <main className={`flex-1 overflow-y-auto p-8 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-0' : 'ml-80'
          }`}>
            <div className="grid grid-cols-2 gap-6 max-w-7xl mx-auto">
              {categories.map((category) => (
                <CategorySection
                  key={category.id}
                  category={category}
                  items={items.filter(item => item.category === category.id)}
                  onItemClick={setEditingItem}
                />
              ))}
            </div>
          </main>
        </div>

        <DragOverlay>
          {activeItem ? (
            <div className="opacity-50">
              <MediaCard item={activeItem} onClick={() => {}} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {editingItem && (
        <EditPanel
          item={editingItem}
          onUpdate={handleUpdateItem}
          onDelete={handleDeleteItem}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  );
}
