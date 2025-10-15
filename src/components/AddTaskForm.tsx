import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AddTaskFormProps {
  newTaskText: string;
  isLoading: boolean;
  onTextChange: (text: string) => void;
  onAddTask: () => void;
  onCancel: () => void;
  onStartAdding: () => void;
  isAdding: boolean;
  hasTasks: boolean;
}

const AddTaskForm = ({
  newTaskText,
  isLoading,
  onTextChange,
  onAddTask,
  onCancel,
  onStartAdding,
  isAdding,
  hasTasks,
}: AddTaskFormProps) => {
  if (!isAdding) {
    return hasTasks ? (
      <button
        onClick={onStartAdding}
        className="w-full mt-6 py-3 text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
      >
        <Plus className="w-4 h-4" />
        <span>Add task</span>
      </button>
    ) : null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <Input
        type="text"
        placeholder="Enter task description"
        value={newTaskText}
        onChange={(e) => onTextChange(e.target.value)}
        className="w-full mb-4 px-3 py-2 text-base border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        autoFocus
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !isLoading) onAddTask();
          if (e.key === 'Escape') onCancel();
        }}
      />
      <div className="flex space-x-3">
        <Button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md transition-all duration-200"
        >
          Cancel
        </Button>
        <Button
          onClick={onAddTask}
          disabled={!newTaskText.trim() || isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-md transition-all duration-200"
        >
          {isLoading ? 'Adding...' : 'Add Task'}
        </Button>
      </div>
    </div>
  );
};

export default AddTaskForm;
