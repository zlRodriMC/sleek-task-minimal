import React from 'react';

interface TaskHeaderProps {
  userEmail: string;
  isGuest: boolean;
  onLogout: () => void;
}

const TaskHeader = ({ userEmail, isGuest, onLogout }: TaskHeaderProps) => {
  return (
    <header className="bg-white border-b border-gray-100 px-8 py-6">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light text-gray-900">Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            {userEmail} {isGuest && '(Guest - not saved)'}
          </p>
        </div>
        <button
          onClick={onLogout}
          className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          {isGuest ? 'Exit Guest Mode' : 'Sign out'}
        </button>
      </div>
    </header>
  );
};

export default TaskHeader;
