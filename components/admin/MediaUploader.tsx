'use client';

import { useState, useRef } from 'react';
import { Upload, X, Loader2, Music } from 'lucide-react';
import toast from 'react-hot-toast';

interface SingleUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  label: string;
  accept?: string;
}

export function SingleUploader({ value, onChange, label, accept = 'image/*' }: SingleUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        onChange(data.url);
        toast.success('Uploaded!');
      }
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
      {value ? (
        <div className="relative inline-block">
          <img src={value} alt={label} className="h-32 w-auto rounded-lg border border-gray-200 object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition-colors"
        >
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
          ) : (
            <>
              <Upload className="w-6 h-6 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Click to upload</p>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  );
}

interface AudioUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  label: string;
}

export function AudioUploader({ value, onChange, label }: AudioUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) {
        onChange(data.url);
        toast.success('Music uploaded!');
      }
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
      {value ? (
        <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 flex items-center gap-3">
          <Music className="w-4 h-4 text-gray-400 shrink-0" />
          <audio src={value} controls className="flex-1 min-w-0" style={{ height: 32 }} />
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-red-500 hover:text-red-600 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-gray-400 transition-colors"
        >
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
          ) : (
            <>
              <Music className="w-6 h-6 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">Click to upload audio</p>
              <p className="text-xs text-gray-400 mt-1">MP3, OGG, WAV</p>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  );
}

interface MultiUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  label: string;
}

export function MultiUploader({ value, onChange, label }: MultiUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList) => {
    setUploading(true);
    const newUrls: string[] = [];
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append('file', file);
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (data.url) newUrls.push(data.url);
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    onChange([...value, ...newUrls]);
    toast.success(`${newUrls.length} photo(s) uploaded`);
    setUploading(false);
  };

  const remove = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
      <div className="flex flex-wrap gap-3 mb-3">
        {value.map((url, i) => (
          <div key={i} className="relative">
            <img src={url} alt={`Photo ${i + 1}`} className="h-20 w-20 object-cover rounded-lg border border-gray-200" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        <div
          onClick={() => inputRef.current?.click()}
          className="h-20 w-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
        >
          {uploading ? <Loader2 className="w-5 h-5 animate-spin text-gray-400" /> : <Upload className="w-5 h-5 text-gray-400" />}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
    </div>
  );
}
