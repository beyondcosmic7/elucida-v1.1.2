"use client";

import { MarvelCharacter, Variant } from '@/types';
import { VariantProfile } from './VariantProfile';
import { motion, AnimatePresence } from 'motion/react';

interface VariantGridProps {
  items: (MarvelCharacter | Variant)[];
  isVariant?: boolean;
}

export function VariantGrid({ items, isVariant = false }: VariantGridProps) {
  return (
    <motion.div 
      layout
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <VariantProfile data={item} isVariant={isVariant} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
