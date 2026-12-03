'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { Upload, X, Image as ImageIcon, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { uploadMediaFile } from '@/lib/utils';
import { OptimizedImage } from './OptimizedImage';
import { GalleryImage } from '@/lib/types';

const generateId = () => Math.random().toString(36).substr(2, 9);

interface GalleryUploaderProps {
  images: GalleryImage[];
  onChange: (images: GalleryImage[]) => void;
  className?: string;
  maxImages?: number;
  /** Seed showDescription on freshly uploaded photos (gallery default). */
  descriptionsDefault?: boolean;
}

export function GalleryUploader({ images, onChange, className, maxImages = 20, descriptionsDefault = false }: GalleryUploaderProps) {
  const [uploadError, setUploadError] = useState('');
  const onDrop = useCallback(async (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    const newImages: GalleryImage[] = [];
    setUploadError('');
    // react-dropzone hands rejected files straight to us; without this the
    // unsupported ones (HEIC, AVIF, BMP, ...) vanish without any feedback.
    if (rejectedFiles.length) {
      const first = rejectedFiles[0];
      const code = first.errors[0]?.code;
      const reason =
        code === 'file-invalid-type' ? 'Unsupported file type — use JPG, PNG, WebP or GIF (iPhone HEIC photos must be converted to JPEG first)'
        : code === 'too-many-files' ? `You can add up to ${maxImages} images at a time`
        : first.errors[0]?.message || 'the file was rejected';
      setUploadError(`${first.file.name || 'File'}: ${reason}`);
    }
    if (!acceptedFiles.length) return;
    if (images.length >= maxImages) {
      setUploadError(`This gallery is full (${maxImages} images). Remove one before adding more.`);
      return;
    }
    for (const file of acceptedFiles) {
      if (images.length + newImages.length >= maxImages) break;
      let url: string;
      try {
        // F12: gallery images are stored as uploaded URLs, not base64 copies
        url = await uploadMediaFile(file);
      } catch (error) {
        setUploadError(`${file.name}: ${error instanceof Error ? error.message : 'upload failed'}`);
        continue;
      }
      // Capture natural image dimensions for aspect-ratio calculations
      const dims = await new Promise<{ width: number; height: number }>((resolve) => {
        const img = new window.Image();
        img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
        img.onerror = () => resolve({ width: 0, height: 0 });
        img.src = url;
      });
      newImages.push({ id: generateId(), url, caption: '', showDescription: descriptionsDefault, naturalWidth: dims.width, naturalHeight: dims.height });
    }
    onChange([...newImages, ...images]);
  }, [images, onChange, maxImages]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    maxFiles: maxImages,
  });

  const handleRemove = (id: string) => {
    onChange(images.filter(img => img.id !== id));
  };

  const handleCaptionChange = (id: string, caption: string) => {
    onChange(images.map(img => img.id === id ? { ...img, caption } : img));
  };

  const handleDescriptionChange = (id: string, description: string) => {
    onChange(images.map(img => img.id === id ? { ...img, description } : img));
  };

  const handleShowDescriptionChange = (id: string, showDescription: boolean) => {
    onChange(images.map(img => img.id === id ? { ...img, showDescription } : img));
  };

  // Pixel Swap: optional alternate photo revealed by the pixel-wave effect.
  const handleSwapChange = (id: string, url: string | null) => {
    onChange(images.map(img => img.id === id ? { ...img, swapImage: url || undefined } : img));
  };

  const handleSwapUpload = async (id: string, file: File) => {
    setUploadError('');
    try {
      const url = await uploadMediaFile(file);
      handleSwapChange(id, url);
    } catch (error) {
      setUploadError(`${file.name}: ${error instanceof Error ? error.message : 'upload failed'}`);
    }
  };

  const canAddMore = images.length < maxImages;

  return (
    <div className={cn('space-y-3', className)}>
      {/* Existing images grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img) => (
            <div key={img.id} className="relative group">
              <OptimizedImage
                src={img.url}
                alt={img.caption || 'Gallery image'}
                className="w-full h-32 object-cover rounded-lg border border-gray-200"
                width={200} height={128}
              />
              <button
                onClick={() => handleRemove(img.id)}
                className="absolute top-1.5 right-1.5 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <input
                type="text"
                value={img.caption || ''}
                onChange={(e) => handleCaptionChange(img.id, e.target.value)}
                placeholder="Caption / title (optional)"
                className="w-full mt-1 px-2 py-1 text-xs text-black border border-gray-200 rounded-md focus:outline-none focus:border-blue-400"
              />
              {/* Image description: black text, own show/hide toggle per photo */}
              <div className="mt-1.5 rounded-md border border-gray-200 p-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-black">Image description</span>
                  <label className="flex items-center gap-1 text-[11px] text-black cursor-pointer select-none whitespace-nowrap">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 accent-blue-600"
                      checked={img.showDescription ?? false}
                      onChange={(e) => handleShowDescriptionChange(img.id, e.target.checked)}
                    />
                    Show
                  </label>
                </div>
                <textarea
                  value={img.description || ''}
                  onChange={(e) => handleDescriptionChange(img.id, e.target.value)}
                  placeholder="Type the image description…"
                  rows={2}
                  className="w-full mt-1 px-2 py-1 text-xs text-black placeholder:text-gray-400 border border-gray-200 rounded-md focus:outline-none focus:border-blue-400 resize-y"
                />
              </div>
              {/* Pixel Swap alternate photo (optional) */}
              <div className="mt-1.5 flex items-center gap-2">
                {img.swapImage ? (
                  <>
                    <img src={img.swapImage} alt="" className="h-8 w-8 rounded border border-gray-200 object-cover" />
                    <button type="button" onClick={() => handleSwapChange(img.id, null)} className="text-[11px] text-gray-500 hover:text-red-600">Remove swap photo</button>
                  </>
                ) : (
                  <label className="text-[11px] text-gray-500 cursor-pointer hover:text-blue-600 select-none">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (file) handleSwapUpload(img.id, file);
                      }}
                    />
                    + Swap photo (Pixel Swap)
                  </label>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload area */}
      {canAddMore && (
        <div
          {...getRootProps()}
          className={cn(
            'border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-colors',
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-1.5">
            {isDragActive ? (
              <Upload className="w-6 h-6 text-blue-500" />
            ) : (
              <div className="flex items-center gap-1.5">
                <Plus className="w-5 h-5 text-gray-400" />
                <ImageIcon className="w-5 h-5 text-gray-400" />
              </div>
            )}
            <p className="text-sm text-gray-700">
              {isDragActive
                ? 'Drop images here...'
                : images.length === 0
                ? 'Drag & drop images, or click to select'
                : 'Add more images'}
            </p>
            <p className="text-xs text-gray-500">
              {images.length}/{maxImages} images • Supports: JPG, PNG, GIF, WebP
            </p>
            {uploadError && <p role="alert" className="text-xs text-red-600">{uploadError}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
