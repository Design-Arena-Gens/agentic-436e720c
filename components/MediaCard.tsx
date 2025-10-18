import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MediaItem } from '@/types';
import { Star } from 'lucide-react';

interface MediaCardProps {
  item: MediaItem;
  onClick: (item: MediaItem) => void;
}

export default function MediaCard({ item, onClick }: MediaCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-black/30 border border-white/10 hover:border-white/30 transition-all hover:scale-105">
        <img
          src={item.poster}
          alt={item.title}
          className="w-full h-full object-cover"
          onClick={(e) => {
            e.stopPropagation();
            onClick(item);
          }}
        />
        {item.score && (
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold">{item.score}</span>
          </div>
        )}
      </div>
      <p className="mt-2 text-sm font-medium truncate text-center">{item.title}</p>
    </div>
  );
}
