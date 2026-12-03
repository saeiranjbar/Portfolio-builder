'use client';

import React from 'react';
import { NavBarSection, NavBarLink } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Type, PanelTop, Link2, MousePointerClick } from 'lucide-react';
import { generateId } from '@/lib/section-helpers';
import { CollapsibleSection } from '../CollapsibleSection';

interface NavBarEditorProps {
  section: NavBarSection;
  onUpdate: (updates: Partial<NavBarSection>) => void;
}

export function NavBarEditor({ section, onUpdate }: NavBarEditorProps) {
  const links = section.links ?? [];

  const addLink = () => {
    const newLink: NavBarLink = { id: generateId(), label: '', href: '#' };
    onUpdate({ links: [...links, newLink] });
  };
  const updateLink = (id: string, updates: Partial<NavBarLink>) => {
    onUpdate({ links: links.map((l) => (l.id === id ? { ...l, ...updates } : l)) });
  };
  const removeLink = (id: string) => {
    onUpdate({ links: links.filter((l) => l.id !== id) });
  };

  return (
    <div className="space-y-4">

      {/* Logo */}
      <CollapsibleSection title="Logo" icon={Type} defaultOpen>
        <div>
          <Label>Logo text</Label>
          <Input value={section.logoText} onChange={(e) => onUpdate({ logoText: e.target.value })} placeholder="Your Name" />
        </div>
      </CollapsibleSection>

      {/* Links */}
      <CollapsibleSection title="Links" icon={Link2} defaultOpen>
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold">Links ({links.length})</Label>
          <Button size="sm" onClick={addLink}><Plus className="w-4 h-4 mr-1" /> Add</Button>
        </div>
        {links.map((link) => (
          <div key={link.id} className="p-4 border rounded-lg space-y-3 bg-gray-50">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Link</span>
              <Button size="sm" variant="ghost" onClick={() => removeLink(link.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
            </div>
            <div>
              <Label>Label</Label>
              <Input value={link.label} onChange={(e) => updateLink(link.id, { label: e.target.value })} placeholder="About" />
            </div>
            <div>
              <Label>Link (URL or #section)</Label>
              <Input value={link.href} onChange={(e) => updateLink(link.id, { href: e.target.value })} placeholder="#about" />
            </div>
          </div>
        ))}
        {links.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No links yet. Click &quot;Add&quot; to create one.</p>}
      </CollapsibleSection>

      {/* Call to action */}
      <CollapsibleSection title="Button" icon={MousePointerClick}>
        <div className="space-y-3">
          <div>
            <Label>Button text</Label>
            <Input value={section.ctaLabel ?? ''} onChange={(e) => onUpdate({ ctaLabel: e.target.value })} placeholder="Hire me" />
          </div>
          <div>
            <Label>Button link</Label>
            <Input value={section.ctaHref ?? ''} onChange={(e) => onUpdate({ ctaHref: e.target.value })} placeholder="#contact" />
          </div>
          <p className="text-xs text-gray-500">Leave the text empty to hide the button.</p>
        </div>
      </CollapsibleSection>

      {/* Behavior */}
      <CollapsibleSection title="Behavior" icon={PanelTop}>
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-sm text-gray-700">Stick to top while scrolling</span>
          <input
            type="checkbox"
            checked={section.sticky !== false}
            onChange={(e) => onUpdate({ sticky: e.target.checked })}
            className="h-4 w-4"
          />
        </label>
      </CollapsibleSection>
    </div>
  );
}
