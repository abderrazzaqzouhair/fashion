'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Product, ProductSize } from '@/lib/products';
import { cn } from '@/lib/utils';
import { Heart, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Get first media item from first available size
  const firstSize = product.sizes[0] as ProductSize;
  const firstMedia = product.media[firstSize]?.[0];

  useEffect(() => {
    if (videoRef.current && firstMedia?.type === 'video') {
      if (isHovered) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered, firstMedia]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <Link href={`/product/${product.slug}`}>
        <div
          className="relative aspect-square overflow-hidden rounded-2xl bg-black"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {firstMedia?.type === 'video' ? (
            <video
              ref={videoRef}
              src={firstMedia.url}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loop
              muted
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              src={firstMedia?.url || '/placeholder.jpg'}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          )}

          {/* Overlay Actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <motion.button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "rounded-full bg-white/90 p-3 backdrop-blur-sm transition-colors",
                isWishlisted && "bg-red-500 text-white"
              )}
            >
              <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="rounded-full bg-white/90 p-3 backdrop-blur-sm"
            >
              <ShoppingBag className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-4 space-y-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-lg font-medium transition-colors hover:text-foreground/80">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground">{product.color}</p>
        <p className="text-xl font-semibold">${product.price}</p>
      </div>
    </motion.div>
  );
}

