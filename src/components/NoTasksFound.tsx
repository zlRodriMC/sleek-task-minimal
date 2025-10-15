import React from 'react';
import { Search } from 'lucide-react';

interface NoTasksFoundProps {
  searchText: string;
}

const NoTasksFound = ({ searchText }: NoTasksFoundProps) => {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
        <Search className="w-6 h-6 text-gray-400" />
      </div>
      <h2 className="text-xl font-light text-gray-900 mb-2">No tasks found</h2>
      <p className="text-gray-500 text-sm">
        No tasks match "{searchText}". Try a different search term.
      </p>
    </div>
  );
};

export default NoTasksFound;
