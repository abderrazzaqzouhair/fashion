'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { getProductsByCategory } from '@/lib/products';

export default function ShoesPage() {
  const shoes = getProductsByCategory('shoe');

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Shoes
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Step into luxury with our premium shoe collection
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shoes.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}

