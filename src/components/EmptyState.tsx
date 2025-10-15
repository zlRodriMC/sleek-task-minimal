import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  onAddFirstTask: () => void;
}

const EmptyState = ({ onAddFirstTask }: EmptyStateProps) => {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
        <Plus className="w-6 h-6 text-gray-400" />
      </div>
      <h2 className="text-xl font-light text-gray-900 mb-2">No tasks yet</h2>
      <p className="text-gray-500 text-sm mb-8">Start by adding your first task</p>
      <Button
        onClick={onAddFirstTask}
        className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-all duration-200"
      >
        Add first task
      </Button>
    </div>
  );
};

export default EmptyState;
