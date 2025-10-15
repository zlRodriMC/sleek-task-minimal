import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface UseTasksProps {
  isGuest?: boolean;
}

export const useTasks = ({ isGuest = false }: UseTasksProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const { toast } = useToast();

  // Load tasks on component mount
  useEffect(() => {
    if (isGuest) {
      // Load from localStorage for guest users
      const savedTasks = localStorage.getItem('guest_tasks');
      if (savedTasks) {
        try {
          const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
            ...task,
            createdAt: new Date(task.createdAt)
          }));
          setTasks(parsedTasks);
        } catch (error) {
          console.error('Error parsing saved tasks:', error);
        }
      }
    } else {
      // Load from Supabase for authenticated users
      loadTasks();
    }
  }, [isGuest]);

  // Save to localStorage whenever tasks change (for guest users)
  useEffect(() => {
    if (isGuest) {
      localStorage.setItem('guest_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isGuest]);

  const loadTasks = async () => {
    if (isGuest) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Error loading tasks",
          description: error.message,
          variant: "destructive",
        });
      } else {
        const formattedTasks = data.map(task => ({
          id: task.id,
          text: task.text,
          completed: task.completed,
          createdAt: new Date(task.created_at)
        }));
        setTasks(formattedTasks);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load tasks",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addTask = async () => {
    console.log('🔄 addTask called - checking if already in progress...');
    
    if (!newTaskText.trim()) {
      console.log('❌ addTask: No text provided, returning early');
      return;
    }

    // Prevent multiple clicks during async operation
    if (isLoading) {
      console.log('⚠️ addTask: Already in progress, ignoring click');
      return;
    }

    console.log('✅ addTask: Starting task creation...');
    setIsLoading(true);

    // BUG: Using Date.now() for ID - rapid clicks get same timestamp!
    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      completed: false,
      createdAt: new Date()
    };

    console.log('📝 addTask: Created task object:', newTask);

    if (isGuest) {
      console.log('👤 addTask: Guest mode - adding to local state');
      // BUG: No loading state - button stays clickable during state update
      setTasks([newTask, ...tasks]);
    } else {
      console.log('🔐 addTask: Authenticated mode - adding to Supabase');
      // Add to Supabase for authenticated users
      try {
        // Get the current user
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          console.log('❌ addTask: User not authenticated');
          toast({
            title: "Error",
            description: "User not authenticated",
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }

        console.log('👤 addTask: User authenticated, inserting to database...');
        // BUG: No loading state set - button clickable during async operation!
        const { error } = await supabase
          .from('tasks')
          .insert({
            text: newTask.text,
            completed: newTask.completed,
            user_id: user.id
          });

        if (error) {
          console.log('❌ addTask: Database insert error:', error);
          toast({
            title: "Error adding task",
            description: error.message,
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }

        console.log('✅ addTask: Database insert successful, reloading tasks...');
        // BUG: This async call takes time - multiple clicks can happen before this completes!
        await loadTasks();
      } catch (error) {
        console.log('❌ addTask: Unexpected error:', error);
        toast({
          title: "Error",
          description: "Failed to add task",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }
    }

    console.log('🎉 addTask: Task creation completed successfully');
    setNewTaskText('');
    setIsAdding(false);
    setIsLoading(false);
  };

  const toggleTask = async (id: string) => {
    const taskToUpdate = tasks.find(task => task.id === id);
    if (!taskToUpdate) return;

    const updatedTask = { ...taskToUpdate, completed: !taskToUpdate.completed };

    if (isGuest) {
      // Update local state for guest users
      setTasks(tasks.map(task =>
        task.id === id ? updatedTask : task
      ));
    } else {
      // Update in Supabase for authenticated users
      try {
        const { error } = await supabase
          .from('tasks')
          .update({ completed: updatedTask.completed })
          .eq('id', id);

        if (error) {
          toast({
            title: "Error updating task",
            description: error.message,
            variant: "destructive",
          });
          return;
        }

        setTasks(tasks.map(task =>
          task.id === id ? updatedTask : task
        ));
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to update task",
          variant: "destructive",
        });
      }
    }
  };

  const deleteTask = async (id: string) => {
    if (isGuest) {
      // Remove from local state for guest users
      setTasks(tasks.filter(task => task.id !== id));
    } else {
      // Delete from Supabase for authenticated users
      try {
        const { error } = await supabase
          .from('tasks')
          .delete()
          .eq('id', id);

        if (error) {
          toast({
            title: "Error deleting task",
            description: error.message,
            variant: "destructive",
          });
          return;
        }

        setTasks(tasks.filter(task => task.id !== id));
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete task",
          variant: "destructive",
        });
      }
    }
  };

  const cancelAdd = () => {
    setNewTaskText('');
    setIsAdding(false);
  };

  const startAdding = () => {
    setIsAdding(true);
  };

  // Filter tasks based on search text
  const filteredTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(searchText.toLowerCase())
  );

  return {
    // State
    tasks: filteredTasks,
    allTasks: tasks, // Keep original tasks for reference
    isAdding,
    newTaskText,
    isLoading,
    searchText,
    
    // Actions
    addTask,
    toggleTask,
    deleteTask,
    cancelAdd,
    startAdding,
    loadTasks,
    
    // Setters
    setNewTaskText,
    setSearchText,
  };
};
