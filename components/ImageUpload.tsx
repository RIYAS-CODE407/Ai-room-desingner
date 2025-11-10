'use client';

import { useRef, useState } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadProps {
  onImageSelect: (imageUrl: string) => void;
}

export default function ImageUpload({ onImageSelect }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageSelect(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`
        relative border-2 border-dashed rounded-2xl p-12 text-center transition-all
        ${isDragging
          ? 'border-emerald-500 bg-emerald-50'
          : 'border-slate-300 bg-white hover:border-emerald-400 hover:bg-slate-50'
        }
      `}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center">
          <ImageIcon className="w-10 h-10 text-emerald-600" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-slate-900">
            Upload Your Room Photo
          </h3>
          <p className="text-slate-600 max-w-md mx-auto">
            Drag and drop an image here, or click the button below to browse your files
          </p>
        </div>

        <Button
          size="lg"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-5 h-5 mr-2" />
          Choose Image
        </Button>

        <p className="text-sm text-slate-500">
          Supports JPG, PNG, WEBP up to 10MB
        </p>
      </div>
    </div>
  );
}
