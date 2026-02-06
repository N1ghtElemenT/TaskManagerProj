import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from '../types';
import type { TodoItem } from '../types';
import apiService from '../services/api';

interface TodoContextType {
  todos: TodoItem[];
  loading: boolean;
  error?: string;
  fetchTodos: () => Promise<void>;
  addTodo: (todo: Omit<TodoItem, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  updateTodo: (id: number, todo: Partial<TodoItem>) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
  toggleTodo: (id: number) => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(undefined);
    try {
      const data = await apiService.getTodos();
      setTodos(data);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch todos';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (todo: Omit<TodoItem, 'id' | 'userId' | 'createdAt'>) => {
    try {
      const newTodo = await apiService.createTodo(todo);
      setTodos(prev => [newTodo, ...prev]);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to add todo';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const updateTodo = useCallback(async (id: number, updates: Partial<TodoItem>) => {
    try {
      const updated = await apiService.updateTodo(id, updates);
      setTodos(prev => prev.map(todo => (todo.id === id ? updated : todo)));
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update todo';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const deleteTodo = useCallback(async (id: number) => {
    try {
      await apiService.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete todo';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const toggleTodo = useCallback(async (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      await updateTodo(id, { isCompleted: !todo.isCompleted });
    }
  }, [todos, updateTodo]);

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        fetchTodos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};
