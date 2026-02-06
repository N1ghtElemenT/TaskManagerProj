import { CheckCircle2, Circle, Trash2, Edit2 } from 'lucide-react';
import type { TodoItem } from '../types';
import { formatDateShort, getPriorityColor, getPriorityLabel, isOverdue } from '../utils/helpers';

interface TodoItemComponentProps {
  todo: TodoItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const TodoItemComponent = ({ todo, onToggle, onEdit, onDelete }: TodoItemComponentProps) => {
  const overdue = isOverdue(todo.dueDate) && !todo.isCompleted;

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border-l-4 transition-all hover:shadow-md ${
        todo.isCompleted ? 'border-gray-300 bg-gray-50' : 'border-indigo-500'
      } ${overdue ? 'border-red-500' : ''}`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={onToggle}
            className="mt-1 flex-shrink-0 focus:outline-none transition-colors"
          >
            {todo.isCompleted ? (
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 hover:text-indigo-500" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3
                className={`text-lg font-semibold ${
                  todo.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
                }`}
              >
                {todo.title}
              </h3>
            </div>

            {todo.description && (
              <p
                className={`text-sm mt-1 ${
                  todo.isCompleted ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {todo.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mt-3 items-center">
              <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(todo.priority)}`}>
                {getPriorityLabel(todo.priority)} Priority
              </span>

              {todo.category && (
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                  {todo.category}
                </span>
              )}

              <span
                className={`text-xs ${
                  overdue ? 'text-red-600 font-semibold' : 'text-gray-500'
                }`}
              >
                {overdue ? '⚠️ Due: ' : 'Due: '}
                {formatDateShort(todo.dueDate)}
              </span>
            </div>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={onEdit}
              className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
              title="Edit"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
