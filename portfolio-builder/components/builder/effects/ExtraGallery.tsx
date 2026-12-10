'use client';
import React from 'react';
import { useReducedMotion } from 'motion/react';
import DecayCard from '@/components/core/DecayCard';
import MorphSlider from '@/components/core/MorphSlider';
import DriftWall from '@/components/core/DriftWall';
import Stack from '@/components/core/Stack';
import Masonry from '@/components/core/Masonry';
import ChromaGrid from '@/components/core/ChromaGrid';
import type { GalleryImage } from '@/lib/types';
import { usePortfolioStore } from '@/lib/store';
export const extraGalleryFor = (count: number) => count >= 1 && !!(usePortfolioStore.getState().portfolio.effects?.decayCard?.enabled || usePortfolioStore.getState().portfolio.effects?.masonry?.enabled || usePortfolioStore.getState().portfolio.effects?.chromaGrid?.enabled || (count >= 2 && (usePortfolioStore.getState().portfolio.effects?.morphSlider?.enabled || usePortfolioStore.getState().portfolio.effects?.driftWall?.enabled || usePortfolioStore.getState().portfolio.effects?.photoStack?.enabled))); 
export function ExtraGallery({ images, onSelect }: { images: GalleryImage[]; onSelect?: (url: string, caption?: string) => void }) {
  const effects = usePortfolioStore(state => state.portfolio.effects);
  const reducedMotion = useReducedMotion();
  const masonryItems = React.useMemo(() => images.map(image => ({ id: image.id, img: image.url, width: image.naturalWidth, height: image.naturalHeight, title: image.caption, description: image.showDescription ? image.description : undefined, alt: image.caption || 'Gallery photo' })), [images]);
  if (effects?.decayCard?.enabled) return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 20, width: '100%' }}>{images.map(image => <button key={image.id} type="button" aria-label={image.caption || 'Open gallery photo'} onClick={() => onSelect?.(image.url, image.caption)} style={{ width: '100%', textAlign: 'left' }}>{reducedMotion ? <img src={image.url} alt={image.caption || 'Gallery photo'} style={{ width: '100%', height: 260, objectFit: 'cover' }} /> : <DecayCard image={image.url} height={260} scope="card" travel={0} tilt={0} radius={12} style={{ width: '100%' }}>{image.caption && <span>{image.caption}</span>}</DecayCard>}</button>)}</div>;
  if (effects?.chromaGrid?.enabled) return <div style={{ width: '100%' }}><ChromaGrid items={images.map(image => ({ image: image.url, title: image.caption || '', alt: image.caption || 'Gallery photo', accent: effects.chromaGrid!.accentColor }))} reveal={effects.chromaGrid.reveal} onItemClick={(_item: unknown, index: number) => { const photo = images[index]; if (photo) onSelect?.(photo.url, photo.caption); }} /></div>;
  if (effects?.masonry?.enabled) return <div style={{ width: '100%' }}><Masonry items={masonryItems} hoverEffect={effects.masonry.hoverEffect} captions={effects.masonry.captions} lightbox draggable={false} /></div>;
  if (effects?.photoStack?.enabled) return <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '50px 20px' }}><div style={{ width: 'min(70vw, 320px)', height: 320 }}><Stack layout={effects.photoStack.layout} sendToBackOnClick cards={images.map((image, i) => <img key={i} src={image.url} alt={image.caption || 'Gallery photo'} />)} /></div></div>;
  if (effects?.morphSlider?.enabled) return <div style={{ width: '100%', height: 450, position: 'relative' }}><MorphSlider items={images.map(image => ({ image: image.url, caption: image.caption }))} transition={effects.morphSlider.transition} autoplay={effects.morphSlider.autoplay} /></div>;
  if (effects?.driftWall?.enabled) return <div style={{ width: '100%', height: 480, position: 'relative', overflow: 'hidden' }}><DriftWall items={images.map(image => ({ image: image.url, title: image.caption }))} speed={effects.driftWall.speed} /></div>;
  return null;
}
