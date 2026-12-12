'use client';

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

type Props = {
  name: string;
  label: string;
  defaultValue?: string | null;
  placeholder?: string;
  aspect?: 'square' | 'wide';
};

export function ImageInput({
  name,
  label,
  defaultValue = '',
  placeholder = 'https://... or upload from PC',
  aspect = 'wide',
}: Props) {
  const [value, setValue] = useState(defaultValue ?? '');
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = aspect === 'square' ? 400 : 1000;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/webp', 0.82);
        setValue(compressed);
        toast.success('Image ready! Click Save/Add to apply.');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-zinc-500">{label}</label>
      <div className="flex gap-2">
        <input
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition shrink-0"
        >
          <Upload className="w-3.5 h-3.5" /> Upload
        </button>
        {value && (
          <button
            type="button"
            onClick={() => setValue('')}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:text-red-500 transition shrink-0"
            title="Clear image"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {value ? (
        <div
          className={`overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 ${
            aspect === 'square' ? 'w-20 h-20 rounded-full' : 'w-full max-w-xs h-32 rounded-lg'
          }`}
        >
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
          <ImageIcon className="w-3.5 h-3.5" /> Tip: Paste a GitHub avatar URL (e.g. https://github.com/username.png) or upload a file
        </div>
      )}
    </div>
  );
}
