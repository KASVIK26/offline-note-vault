
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useCategories, Category } from '@/hooks/useNotes';

interface CategorySelectorProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export const CategorySelector = ({ selectedCategory, onSelectCategory }: CategorySelectorProps) => {
  const { data: categories = [], isLoading } = useCategories();

  if (isLoading) {
    return <div className="flex gap-2 mb-6">Loading categories...</div>;
  }

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      <Badge
        variant={selectedCategory === null ? "default" : "secondary"}
        className={`px-4 py-2 rounded-full cursor-pointer transition-all ${
          selectedCategory === null 
            ? "bg-white text-black" 
            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
        }`}
        onClick={() => onSelectCategory(null)}
      >
        All Notes
      </Badge>
      
      {categories.map((category) => (
        <Badge
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "secondary"}
          className={`px-4 py-2 rounded-full cursor-pointer transition-all ${
            selectedCategory === category.id 
              ? "bg-white text-black" 
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"
          }`}
          onClick={() => onSelectCategory(category.id)}
        >
          {category.name}
        </Badge>
      ))}
      
      <Badge className="px-4 py-2 rounded-full bg-gray-700 text-gray-300 hover:bg-gray-600 cursor-pointer">
        <Plus className="w-3 h-3 mr-1" />
        Create Category
      </Badge>
    </div>
  );
};
