import { useState } from 'react';

interface CreateCourseFormProps {
  onCreate: (title: string) => Promise<void>;
}

export function CreateCourseForm({ onCreate }: CreateCourseFormProps) {
  const [title, setTitle] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    await onCreate(trimmed);
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        placeholder="New course or subject name..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="min-h-11 flex-1 rounded-xl border border-[#E4E2DC] bg-white px-4 py-2.5 text-sm text-[#1F1E1B] outline-none placeholder:text-[#8A867C] focus:border-[#3B4BD6] focus:ring-2 focus:ring-[#3B4BD6]/30"
      />
      <button
        type="submit"
        className="min-h-11 rounded-xl bg-[#3B4BD6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3441B8]"
      >
        Create
      </button>
    </form>
  );
}
