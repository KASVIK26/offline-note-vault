
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Sparkles } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNotes, useCreateNote, useUpdateNote, Note } from '@/hooks/useNotes';
import { CategorySelector } from '@/components/CategorySelector';
import { NotesHeader } from '@/components/NotesHeader';
import { NoteCard } from '@/components/NoteCard';
import { RichTextEditor } from '@/components/RichTextEditor';
import { Navigate } from 'react-router-dom';
import { format } from 'date-fns';

const NotesPage = () => {
  const { user, loading } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  const { data: notes = [], isLoading: notesLoading } = useNotes(selectedCategory || undefined);
  const createNote = useCreateNote();
  const updateNote = useUpdateNote();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleCreateNote = async () => {
    if (!newNoteTitle.trim()) return;
    
    try {
      const result = await createNote.mutateAsync({
        title: newNoteTitle,
        content: newNoteContent,
        categoryId: selectedCategory || undefined,
      });
      
      setSelectedNote(result);
      setIsCreatingNote(false);
      setNewNoteTitle('');
      setNewNoteContent('');
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

  const handleUpdateNote = (noteId: string, content: string) => {
    updateNote.mutate({
      id: noteId,
      content,
    });
  };

  const handleUpdateNoteTitle = (noteId: string, title: string) => {
    updateNote.mutate({
      id: noteId,
      title,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <NotesHeader />
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Notes List */}
          <div className="lg:col-span-1 space-y-6">
            <CategorySelector 
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Your Notes</h2>
              <Button 
                onClick={() => setIsCreatingNote(true)}
                className="bg-white text-black hover:bg-gray-100 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Note
              </Button>
            </div>

            {/* Create Note Form */}
            {isCreatingNote && (
              <Card className="bg-gray-900/50 border-gray-700 p-4 space-y-3">
                <input
                  type="text"
                  placeholder="Note title..."
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-gray-400 text-lg font-semibold border-none outline-none"
                  autoFocus
                />
                <div className="flex gap-2">
                  <Button 
                    size="sm"
                    onClick={handleCreateNote}
                    disabled={!newNoteTitle.trim()}
                    className="bg-white text-black hover:bg-gray-100"
                  >
                    Create
                  </Button>
                  <Button 
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setIsCreatingNote(false);
                      setNewNoteTitle('');
                      setNewNoteContent('');
                    }}
                    className="text-gray-400 hover:text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            )}

            {/* Notes List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notesLoading ? (
                <div className="text-gray-400">Loading notes...</div>
              ) : notes.length === 0 ? (
                <div className="text-gray-400 text-center py-8">
                  No notes found. Create your first note!
                </div>
              ) : (
                notes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onClick={() => setSelectedNote(note)}
                  />
                ))
              )}
            </div>
          </div>

          {/* Note Editor */}
          <div className="lg:col-span-2">
            {selectedNote ? (
              <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-6 min-h-96">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <input
                      type="text"
                      value={selectedNote.title}
                      onChange={(e) => {
                        const newTitle = e.target.value;
                        setSelectedNote({ ...selectedNote, title: newTitle });
                        handleUpdateNoteTitle(selectedNote.id, newTitle);
                      }}
                      className="text-2xl font-bold bg-transparent text-white border-none outline-none flex-1"
                    />
                  </div>
                  
                  <div className="text-gray-400 text-sm">
                    {format(new Date(selectedNote.updated_at), 'MMMM dd, yyyy \'at\' HH:mm')}
                  </div>

                  <RichTextEditor
                    content={selectedNote.content || ''}
                    onChange={(content) => handleUpdateNote(selectedNote.id, content)}
                    placeholder="What's on your mind today?"
                  />

                  <div className="flex items-center gap-2 text-purple-400 pt-4">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm">AI-powered insights available</span>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-6 min-h-96 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">📝</div>
                  <h3 className="text-2xl font-bold text-gray-300">Select a note to get started</h3>
                  <p className="text-gray-400">Choose a note from the list or create a new one to begin writing.</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesPage;
