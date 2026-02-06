import { useEffect, useState, useMemo } from 'react';
import { useTodos } from '../context/TodoContext';
import { TodoItemComponent } from '../components/TodoItemComponent';
import { TodoForm } from '../components/TodoForm';
import { Header } from '../components/Header';
import { Plus, Filter } from 'lucide-react';
import type { TodoItem } from '../types';

type FilterType = 'all' | 'active' | 'completed';

export const DashboardPage = () => {
  const { todos, loading, error, fetchTodos, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodos();
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const categories = useMemo(
    () => Array.from(new Set(todos.map(t => t.category).filter(Boolean))),
    [todos]
  );

  const filteredTodos = useMemo(() => {
    let result = todos;

    // Apply filter
    if (filter === 'active') {
      result = result.filter(t => !t.isCompleted);
    } else if (filter === 'completed') {
      result = result.filter(t => t.isCompleted);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter(t => t.category === selectedCategory);
    }

    return result;
  }, [todos, filter, searchQuery, selectedCategory]);

  const handleSubmit = async (formData: Omit<TodoItem, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingTodo) {
        await updateTodo(editingTodo.id, formData);
      } else {
        await addTodo(formData);
      }
      setShowForm(false);
      setEditingTodo(null);
    } catch (err) {
      console.error('Failed to save todo:', err);
    }
  };

  const handleEdit = (todo: TodoItem) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTodo(id);
      } catch (err) {
        console.error('Failed to delete todo:', err);
      }
    }
  };

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.isCompleted).length,
    active: todos.filter(t => !t.isCompleted).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-indigo-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="text-4xl text-indigo-200">📋</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{stats.completed}</p>
              </div>
              <div className="text-4xl text-green-200">✅</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active</p>
                <p className="text-3xl font-bold text-gray-900">{stats.active}</p>
              </div>
              <div className="text-4xl text-orange-200">🔥</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <button
              onClick={() => {
                setEditingTodo(null);
                setShowForm(true);
              }}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>

            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex gap-2 items-center">
              <Filter className="w-4 h-4 text-gray-600" />
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'active'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'completed'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Completed
              </button>
            </div>

            {categories.length > 0 && (
              <div className="flex gap-2 items-center ml-auto">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === null
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat || null)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredTodos.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || selectedCategory
                ? 'Try adjusting your filters'
                : 'Create your first task to get started'}
            </p>
            {!searchQuery && !selectedCategory && (
              <button
                onClick={() => {
                  setEditingTodo(null);
                  setShowForm(true);
                }}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Create First Task
              </button>
            )}
          </div>
        )}

        {/* Todo List */}
        {!loading && filteredTodos.length > 0 && (
          <div className="space-y-4">
            {filteredTodos.map(todo => (
              <TodoItemComponent
                key={todo.id}
                todo={todo}
                onToggle={() => toggleTodo(todo.id)}
                onEdit={() => handleEdit(todo)}
                onDelete={() => handleDelete(todo.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Todo Form Modal */}
      {showForm && (
        <TodoForm
          onSubmit={handleSubmit}
          initialData={editingTodo || undefined}
          onCancel={() => {
            setShowForm(false);
            setEditingTodo(null);
          }}
        />
      )}
    </div>
  );
};
