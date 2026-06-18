import { useEffect, useRef, useState } from 'react';
import { Check, Trash2, Pencil, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <li className="group flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition',
          todo.completed
            ? 'bg-brand border-brand text-white'
            : 'border-gray-300 hover:border-brand'
        )}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') saveEdit();
            if (e.key === 'Escape') cancelEdit();
          }}
          onBlur={saveEdit}
          className="flex-1 px-2 py-1 border-b-2 border-brand focus:outline-none text-gray-800 bg-transparent"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={clsx(
            'flex-1 text-gray-800 select-none cursor-pointer break-words',
            todo.completed && 'line-through text-gray-400'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition">
        {isEditing ? (
          <button
            type="button"
            onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              cancelEdit();
            }}
            aria-label="Cancel edit"
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit todo"
            className="p-2 rounded-lg text-gray-400 hover:text-brand hover:bg-indigo-50"
          >
            <Pencil size={16} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}
