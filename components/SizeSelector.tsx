'use client';

import { ProductSize } from '@/lib/products';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SizeSelectorProps {
  sizes: ProductSize[];
  selectedSize: ProductSize;
  onSizeChange: (size: ProductSize) => void;
}

export function SizeSelector({ sizes, selectedSize, onSizeChange }: SizeSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Size</span>
        <span className="text-sm text-muted-foreground">({selectedSize})</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <motion.button
            key={size}
            onClick={() => onSizeChange(size)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative px-6 py-3 rounded-xl border-2 transition-all duration-300",
              "font-medium text-sm",
              selectedSize === size
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-transparent hover:border-foreground/50"
            )}
          >
            {size}
            {selectedSize === size && (
              <motion.div
                layoutId="sizeIndicator"
                className="absolute inset-0 rounded-xl border-2 border-foreground"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

