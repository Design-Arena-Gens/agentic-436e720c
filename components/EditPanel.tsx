import { useState } from 'react';
import { MediaItem } from '@/types';
import { X, Trash2 } from 'lucide-react';

interface EditPanelProps {
  item: MediaItem;
  onUpdate: (item: MediaItem) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export default function EditPanel({ item, onUpdate, onDelete, onClose }: EditPanelProps) {
  const [editedItem, setEditedItem] = useState(item);

  const handleScoreClick = (score: number) => {
    setEditedItem({ ...editedItem, score });
  };

  const handleSave = () => {
    onUpdate(editedItem);
  };

  const handleDelete = () => {
    onDelete(item.id);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />
      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 max-w-md w-full mx-4 pointer-events-auto animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-2xl font-bold">{item.title}</h2>
            <button
              onClick={onClose}
              className="bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Title</label>
              <input
                type="text"
                value={editedItem.title}
                onChange={(e) => setEditedItem({ ...editedItem, title: e.target.value })}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Poster URL</label>
              <input
                type="text"
                value={editedItem.poster}
                onChange={(e) => setEditedItem({ ...editedItem, poster: e.target.value })}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3 text-gray-300">Score</label>
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                  <button
                    key={score}
                    onClick={() => handleScoreClick(score)}
                    className={`w-10 h-10 rounded-lg font-bold transition-all ${
                      editedItem.score === score
                        ? 'bg-white text-black scale-110'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
              {editedItem.score && (
                <button
                  onClick={() => setEditedItem({ ...editedItem, score: undefined })}
                  className="mt-2 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Clear score
                </button>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Notes</label>
              <textarea
                value={editedItem.notes || ''}
                onChange={(e) => setEditedItem({ ...editedItem, notes: e.target.value })}
                placeholder="Add your notes..."
                rows={4}
                className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 bg-white text-black hover:bg-gray-200 font-medium py-3 rounded-lg transition-colors"
              >
                Save
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
