'use client';

import React from 'react';
import { usePortfolioStore } from '@/lib/store';
import { HeroEditor } from './editors/HeroEditor';
import { AboutEditor } from './editors/AboutEditor';
import { ProjectsEditor } from './editors/ProjectsEditor';
import { SkillsEditor } from './editors/SkillsEditor';
import { ExperienceEditor } from './editors/ExperienceEditor';
import { EducationEditor } from './editors/EducationEditor';
import { TestimonialsEditor } from './editors/TestimonialsEditor';
import { ContactEditor } from './editors/ContactEditor';
import { SocialEditor } from './editors/SocialEditor';
import { FooterEditor } from './editors/FooterEditor';
import { CTABannerEditor } from './editors/CTABannerEditor';
import { ServicesEditor } from './editors/ServicesEditor';
import { ProcessEditor } from './editors/ProcessEditor';
import { StatsEditor } from './editors/StatsEditor';
import { AwardsEditor } from './editors/AwardsEditor';
import { PressEditor } from './editors/PressEditor';
import { CertificationsEditor } from './editors/CertificationsEditor';
import { BlogEditor } from './editors/BlogEditor';
import { FAQEditor } from './editors/FAQEditor';
import { NewsletterEditor } from './editors/NewsletterEditor';

import { PortfolioSection } from '@/lib/types';
import { ChevronDown, ChevronRight, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SectionEditor() {

  const { portfolio, selectedSectionId, selectSection, updateSection, removeSection } = usePortfolioStore();

  const handleUpdate = (sectionId: string, updates: Partial<PortfolioSection>) => {
    updateSection(sectionId, updates);
  };

  const renderEditorForSection = (section: PortfolioSection) => {
    const handleUpdate = (updates: Partial<PortfolioSection>) => {
      updateSection(section.id, updates);
    };
    switch (section.type) {
      case 'hero':
        return <HeroEditor section={section as any} onUpdate={handleUpdate} />;
      case 'about':
        return <AboutEditor section={section as any} onUpdate={handleUpdate} />;
      case 'projects':
        return <ProjectsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'skills':
        return <SkillsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'experience':
        return <ExperienceEditor section={section as any} onUpdate={handleUpdate} />;
      case 'education':
        return <EducationEditor section={section as any} onUpdate={handleUpdate} />;
      case 'testimonials':
        return <TestimonialsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'contact':
        return <ContactEditor section={section as any} onUpdate={handleUpdate} />;
      case 'social':
        return <SocialEditor section={section as any} onUpdate={handleUpdate} />;
      case 'footer':
        return <FooterEditor section={section as any} onUpdate={handleUpdate} />;
      case 'ctaBanner':
        return <CTABannerEditor section={section as any} onUpdate={handleUpdate} />;
      case 'services':
        return <ServicesEditor section={section as any} onUpdate={handleUpdate} />;
      case 'process':
        return <ProcessEditor section={section as any} onUpdate={handleUpdate} />;
      case 'stats':
        return <StatsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'awards':
        return <AwardsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'press':
        return <PressEditor section={section as any} onUpdate={handleUpdate} />;
      case 'certifications':
        return <CertificationsEditor section={section as any} onUpdate={handleUpdate} />;
      case 'blog':
        return <BlogEditor section={section as any} onUpdate={handleUpdate} />;
      case 'faq':
        return <FAQEditor section={section as any} onUpdate={handleUpdate} />;
      case 'newsletter':
        return <NewsletterEditor section={section as any} onUpdate={handleUpdate} />;
      default:
        return <div>Unknown section type</div>;
    }
  };

  const handleDelete = (section: PortfolioSection) => {
    const label = getSectionLabel(section);
    if (!window.confirm('Delete the "' + label + '" section? This cannot be undone.')) return;

    removeSection(section.id);
    if (selectedSectionId === section.id) selectSection(null);
  };

  // Get section display label
  const getSectionLabel = (section: PortfolioSection): string => {
    if (section.type === 'hero') return 'Hero Section';
    if ((section as any).title) return (section as any).title;
    return section.type.charAt(0).toUpperCase() + section.type.slice(1);
  };

  return (
    <div className="min-h-0">

      {portfolio.sections.map((section) => {

        const isExpanded = section.id === selectedSectionId;
        return (
          <div key={section.id} className="border-b border-gray-100">
            {/* Accordion Header */}
            <div className={cn(
              'flex items-center border-l-2 transition-colors',
              isExpanded ? 'border-blue-500 bg-blue-100' : 'border-transparent bg-gray-100 hover:bg-gray-200'
            )}>
              <button
                onClick={() => selectSection(isExpanded ? null : section.id)}
                className="flex-1 flex items-center gap-2 px-4 py-3 text-left min-w-0"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
                )}
                <span className={cn(
                  'text-sm font-medium capitalize flex-1 truncate',
                  isExpanded ? 'text-blue-700' : 'text-gray-700'
                )}>
                  {getSectionLabel(section)}
                </span>
                <span className="text-xs text-gray-400 capitalize">{section.type}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(section)}
                className="mr-2 rounded-lg p-2 text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                title="Delete section"
                aria-label="Delete section"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            {/* Accordion Content — only render when expanded */}
            {isExpanded && (
              <div className="px-4 pb-4">
                {renderEditorForSection(section)}
                <MotionControls section={section} onUpdate={(updates) => updateSection(section.id, updates)} />
              </div>
            )}
          </div>
        );
      })}

      {portfolio.sections.length === 0 && (
        <div className="flex items-center justify-center h-full text-gray-500 p-8">
          <div className="text-center">
            <p className="text-sm font-medium">No Sections Yet</p>
            <p className="text-xs mt-1">Add a section to get started</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Per-section scroll-reveal settings. "Default (fade up)" leaves the section
// inheriting the portfolio-wide motion default; "No animation" opts it out.
function MotionControls({ section, onUpdate }: { section: PortfolioSection; onUpdate: (updates: Partial<PortfolioSection>) => void }) {
  const animation = ((section as any).animation ?? {}) as { type?: string; speed?: string };
  const write = (next: { type?: string; speed?: string }) => {
    const clean: Record<string, string> = {};
    if (next.type) clean.type = next.type;
    if (next.speed) clean.speed = next.speed;
    onUpdate({ animation: Object.keys(clean).length ? clean : undefined } as any);
  };
  return (
    <div className="mt-4 rounded-lg border border-gray-200 p-3">
      <p className="text-sm font-medium text-gray-700">Scroll Animation</p>
      <p className="text-xs text-gray-400 mb-2">How this section appears as it scrolls into view. Also applies to the published site.</p>
      <div className="grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1 text-xs text-gray-500">
          Animation
          <select
            value={animation.type ?? ''}
            onChange={(e) => write({ ...animation, type: e.target.value || undefined })}
            className="rounded border border-gray-300 px-2 py-1.5 text-sm text-gray-700"
          >
            <option value="">Default (fade up)</option>
            <option value="fade-up">Fade up</option>
            <option value="fade">Fade</option>
            <option value="scale">Zoom in</option>
            <option value="slide-left">Slide in from left</option>
            <option value="slide-right">Slide in from right</option>
            <option value="blur-in">Blur in</option>
            <option value="none">No animation</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-gray-500">
          Speed
          <select
            value={animation.speed ?? ''}
            onChange={(e) => write({ ...animation, speed: e.target.value || undefined })}
            className="rounded border border-gray-300 px-2 py-1.5 text-sm text-gray-700"
          >
            <option value="">Default</option>
            <option value="slow">Slow</option>
            <option value="normal">Normal</option>
            <option value="fast">Fast</option>
          </select>
        </label>
      </div>
    </div>
  );
}
