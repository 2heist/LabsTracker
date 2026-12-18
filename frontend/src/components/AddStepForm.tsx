import { useState } from 'react';

interface AddStepFormProps {
  onAdd: (data: {
    title: string;
    note?: string;
    resource_url?: string;
  }) => Promise<void>;
}

export function AddStepForm({ onAdd }: AddStepFormProps) {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [url, setUrl] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    await onAdd({
      title: trimmedTitle,
      note: note.trim() || undefined,
      resource_url: url.trim() || undefined,
    });

    setTitle('');
    setNote('');
    setUrl('');
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-2">
      <input
        type="text"
        placeholder="Step title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="min-h-11 w-full rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none placeholder:text-[#8A867C] focus:border-[#3B4BD6] focus:ring-2 focus:ring-[#3B4BD6]/30"
        required
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="min-h-11 rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none placeholder:text-[#8A867C] focus:border-[#3B4BD6] focus:ring-2 focus:ring-[#3B4BD6]/30"
        />
        <input
          type="url"
          placeholder="Link (https://...)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="min-h-11 rounded-lg border border-[#E4E2DC] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none placeholder:text-[#8A867C] focus:border-[#3B4BD6] focus:ring-2 focus:ring-[#3B4BD6]/30"
        />
      </div>
      <button
        type="submit"
        className="min-h-11 rounded-lg bg-[#3B4BD6] px-4 py-2 text-sm font-medium text-white hover:bg-[#3441B8]"
      >
        Add step
      </button>
    </form>
  );
}
