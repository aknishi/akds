import type React from 'react';
import { NavLink } from 'react-router';
import { motion } from 'framer-motion';
import { Card, CardContent, Text } from '@aknishi/akds-reactkit';
import './ComponentCard.css';

export interface ComponentCardProps {
  slug: string;
  name: string;
  description?: string;
  preview: React.ReactNode;
  /** Reduces the preview area's padding — for a preview whose content (e.g. Progress tracker's steps) needs the extra width more than the card's usual breathing room. */
  compactPreview?: boolean;
}

// React 18 has no typing for `inert`, so it's spread as a plain attribute.
const INERT = { inert: '' } as Record<string, string>;

// Stretched-link card: the component name is the card's only link, and its
// ::after (see ComponentCard.css) stretches the click area over the whole card.
// The link is never wrapped around the live preview, because a link can't
// contain buttons, inputs or switches. The preview is `inert`: it keeps
// rendering and animating, but is out of the tab order and the accessibility
// tree and ignores pointer input, so clicks fall through to the link.
export function ComponentCard({ slug, name, description, preview, compactPreview }: ComponentCardProps) {
  return (
    <motion.div className="component-card-motion" whileHover={{ y: -4 }} transition={{ duration: 0.15 }}>
      <Card className="component-card">
        <div
          className={`component-card__preview${compactPreview ? ' component-card__preview--compact' : ''}`}
          {...INERT}
        >
          {preview}
        </div>
        <CardContent>
          <Text as="h3" styleAs="label">
            <NavLink to={`/components/${slug}`} className="component-card__link">
              {name}
            </NavLink>
          </Text>
          {description && (
            <Text styleAs="caption" className="component-card__description">
              {description}
            </Text>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
