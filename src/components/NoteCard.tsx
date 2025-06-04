
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import { Note, useDeleteNote } from '@/hooks/useNotes';
import { format } from 'date-fns';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
}

export const NoteCard = ({ note, onClick }: NoteCardProps) => {
  const deleteNote = useDeleteNote();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote.mutate(note.id);
    }
  };

  const getPreviewText = (content: string | null) => {
    if (!content) return 'No content';
    // Strip HTML tags for preview
    const div = document.createElement('div');
    div.innerHTML = content;
    return div.textContent || div.innerText || 'No content';
  };

  return (
    <Card 
      className="bg-gray-900/30 border-gray-700 p-4 hover:bg-gray-900/50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-white font-semibold text-lg truncate">{note.title}</h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white p-1">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="ghost" 
            className="text-gray-400 hover:text-red-400 p-1"
            onClick={handleDelete}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <p className="text-gray-400 text-sm mb-3 line-clamp-3">
        {getPreviewText(note.content)}
      </p>
      
      <div className="flex justify-between items-center">
        <span className="text-gray-500 text-xs">
          {format(new Date(note.updated_at), 'MMM dd, yyyy')}
        </span>
        <span className="text-gray-500 text-xs">
          {format(new Date(note.updated_at), 'HH:mm')}
        </span>
      </div>
    </Card>
  );
};
