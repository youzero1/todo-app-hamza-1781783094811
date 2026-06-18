import { useState } from 'react';
import { Plus } from 'lucide-react';

type TodoInputProps = {
  onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-gray-800 placeholder-gray-400 shadow-sm"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        className="px-4 py-3 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-1 shadow-sm"
      >
        <Plus size={18} />
        <span className="hidden sm:inline">Add</span>
      </button>
    </form>
  );
}
