'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductSize, MediaType } from '@/lib/products';
import { cn } from '@/lib/utils';
import { Play, Pause } from 'lucide-react';

interface MediaGalleryProps {
  media: MediaType[];
  selectedSize: ProductSize;
  className?: string;
  autoplay?: boolean;
}

export function MediaGallery({ media, selectedSize, className, autoplay = false }: MediaGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentMedia = media[currentIndex];

  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(autoplay);
  }, [selectedSize, autoplay]);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying && isHovering) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, isHovering]);

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main Media Display */}
      <div
        className="relative aspect-square w-full overflow-hidden rounded-2xl bg-black"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedSize}-${currentIndex}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            {currentMedia.type === 'video' ? (
              <video
                ref={videoRef}
                src={currentMedia.url}
                className="h-full w-full object-cover"
                loop
                muted
                playsInline
                preload="auto"
                onLoadedData={() => {
                  if (isPlaying && isHovering && videoRef.current) {
                    videoRef.current.play().catch(() => {});
                  }
                }}
              />
            ) : (
              <img
                src={currentMedia.url}
                alt="Product"
                className="h-full w-full object-cover"
                loading="eager"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Play/Pause Overlay for Videos */}
        {currentMedia.type === 'video' && (
          <motion.button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm transition-opacity hover:bg-black/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="rounded-full bg-white/90 p-4"
              animate={{ scale: isPlaying ? 0.8 : 1 }}
            >
              {isPlaying ? (
                <Pause className="h-8 w-8 text-black" />
              ) : (
                <Play className="h-8 w-8 text-black ml-1" />
              )}
            </motion.div>
          </motion.button>
        )}
      </div>

      {/* Thumbnail Gallery */}
      {media.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {media.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "relative flex-shrink-0 aspect-square w-20 overflow-hidden rounded-xl border-2 transition-all",
                currentIndex === index
                  ? "border-foreground ring-2 ring-foreground/20"
                  : "border-transparent hover:border-foreground/30"
              )}
            >
              {item.type === 'video' ? (
                <video
                  src={item.url}
                  className="h-full w-full object-cover"
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={item.url}
                  alt={`Thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              )}
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="h-4 w-4 text-white" />
                </div>
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

