'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import './halo-input.css';

export const HaloInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function HaloInput({ className, ...props }, ref) {
  return <input ref={ref} className={cn('halo-input', className)} {...props} />;
});
export const HaloTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function HaloTextarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn('halo-input halo-textarea', className)} {...props} />;
});
