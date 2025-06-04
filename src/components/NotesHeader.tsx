
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export const NotesHeader = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input 
            placeholder="Search your note" 
            className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 rounded-xl w-64"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
          <Calendar className="w-5 h-5" />
        </Button>
        <div className="relative group">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center cursor-pointer">
            {user?.user_metadata?.avatar_url ? (
              <img 
                src={user.user_metadata.avatar_url} 
                alt="Profile" 
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <User className="w-4 h-4 text-white" />
            )}
          </div>
          <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <div className="p-3 border-b border-gray-700">
              <p className="text-white font-medium">{user?.user_metadata?.full_name || user?.email}</p>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-700"
              onClick={signOut}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
