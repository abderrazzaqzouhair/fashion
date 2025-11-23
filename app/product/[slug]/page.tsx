'use client';

import { useState, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { MediaGallery } from '@/components/MediaGallery';
import { SizeSelector } from '@/components/SizeSelector';
import { Button } from '@/components/ui/button';
import { getProductBySlug, ProductSize } from '@/lib/products';
import { ShoppingBag, Heart, Minus, Plus } from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const product = getProductBySlug(params.slug as string);
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0] as ProductSize);
    }
  }, [product]);

  if (!product) {
    notFound();
  }

  const currentMedia = product.media[selectedSize] || [];

  const handleSizeChange = (size: ProductSize) => {
    setSelectedSize(size);
    // Media will automatically update via MediaGallery component
  };

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log('Added to cart:', { product: product.id, size: selectedSize, quantity });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Full-Screen Hero Video Section */}
      {currentMedia[0]?.type === 'video' && (
        <section className="relative h-screen w-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            preload="auto"
          >
            <source src={currentMedia[0].url} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/30" />
        </section>
      )}

      {/* Product Details Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Media Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <MediaGallery
              media={currentMedia}
              selectedSize={selectedSize}
              autoplay={false}
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-2xl font-semibold">${product.price}</p>
            </div>

            <p className="text-lg text-muted-foreground">
              {product.description}
            </p>

            <div className="space-y-2">
              <p className="text-sm font-medium">
                Color: <span className="text-muted-foreground">{product.color}</span>
              </p>
              <p className="text-sm font-medium">
                Category: <span className="text-muted-foreground capitalize">{product.category}</span>
              </p>
            </div>

            {/* Size Selector */}
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSizeChange={handleSizeChange}
            />

            {/* Quantity Selector */}
            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium text-muted-foreground">Quantity</span>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleAddToCart}
                className="flex-1 rounded-full py-6 text-lg"
                size="lg"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={isWishlisted ? "border-red-500 text-red-500" : ""}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
              </Button>
            </div>

            {/* Additional Info */}
            <div className="pt-6 border-t border-border space-y-4">
              <details className="group">
                <summary className="cursor-pointer text-sm font-medium list-none">
                  Shipping & Returns
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  Free shipping on orders over $200. Returns accepted within 30 days.
                </p>
              </details>
              <details className="group">
                <summary className="cursor-pointer text-sm font-medium list-none">
                  Care Instructions
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  Hand wash recommended. Do not bleach. Dry flat.
                </p>
              </details>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 border-t border-border">
        <h2 className="mb-8 text-3xl font-bold">You May Also Like</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Related products would go here */}
        </div>
      </section>
    </div>
  );
}

