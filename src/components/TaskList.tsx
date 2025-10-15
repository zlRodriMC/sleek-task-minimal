
import React from 'react';
import { useTasks } from '@/hooks/useTasks';
import TaskHeader from './TaskHeader';
import EmptyState from './EmptyState';
import TaskItem from './TaskItem';
import AddTaskForm from './AddTaskForm';
import SearchInput from './SearchInput';
import NoTasksFound from './NoTasksFound';

interface TaskListProps {
  userEmail: string;
  onLogout: () => void;
  isGuest?: boolean;
}

const TaskList = ({ userEmail, onLogout, isGuest = false }: TaskListProps) => {
  const {
    tasks,
    allTasks,
    isAdding,
    newTaskText,
    isLoading,
    searchText,
    addTask,
    toggleTask,
    deleteTask,
    cancelAdd,
    startAdding,
    setNewTaskText,
    setSearchText,
  } = useTasks({ isGuest });


  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 text-sm">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TaskHeader 
        userEmail={userEmail} 
        isGuest={isGuest} 
        onLogout={onLogout} 
      />

      <main className="max-w-2xl mx-auto px-8 py-12">
        {/* Show search input only when there are tasks or when searching */}
        {(allTasks.length > 0 || searchText) && (
          <SearchInput
            searchText={searchText}
            onSearchChange={setSearchText}
          />
        )}

        {/* Show empty state only when no tasks exist and not searching */}
        {allTasks.length === 0 && !isAdding && !searchText ? (
          <EmptyState onAddFirstTask={startAdding} />
        ) : (
          <div className="space-y-3">
            {/* Show "No tasks found" when search returns empty results */}
            {tasks.length === 0 && searchText && !isAdding ? (
              <NoTasksFound searchText={searchText} />
            ) : (
              <>
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))}

                <AddTaskForm
                  newTaskText={newTaskText}
                  isLoading={isLoading}
                  onTextChange={setNewTaskText}
                  onAddTask={addTask}
                  onCancel={cancelAdd}
                  onStartAdding={startAdding}
                  isAdding={isAdding}
                  hasTasks={allTasks.length > 0}
                />
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default TaskList;
