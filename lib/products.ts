export type ProductSize = 'S' | 'M' | 'L' | 'XL';

export type MediaType = {
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
};

export type ProductMedia = {
  [key in ProductSize]: MediaType[];
};

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: 'dress' | 'shoe';
  color: string;
  sizes: ProductSize[];
  media: ProductMedia;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'elegant-black-dress',
    name: 'Elegant Black Dress',
    description: 'A sophisticated black dress with modern cuts and premium fabric',
    price: 299,
    category: 'dress',
    color: 'Black',
    sizes: ['S', 'M', 'L', 'XL'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251012-WA0021.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0015.mp4', thumbnail: '/images/IMG-20251012-WA0021.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251012-WA0024.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0016.mp4', thumbnail: '/images/IMG-20251012-WA0024.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251012-WA0025.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0017.mp4', thumbnail: '/images/IMG-20251012-WA0025.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251012-WA0026.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0018.mp4', thumbnail: '/images/IMG-20251012-WA0026.jpg' },
      ],
    },
    featured: true,
  },
  {
    id: '2',
    slug: 'luxury-white-dress',
    name: 'Luxury White Dress',
    description: 'Premium white dress with elegant design and flowing silhouette',
    price: 349,
    category: 'dress',
    color: 'White',
    sizes: ['S', 'M', 'L'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251012-WA0027.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0019.mp4', thumbnail: '/images/IMG-20251012-WA0027.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251012-WA0028.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0020.mp4', thumbnail: '/images/IMG-20251012-WA0028.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251012-WA0029.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0022.mp4', thumbnail: '/images/IMG-20251012-WA0029.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251012-WA0027.jpg' },
      ],
    },
  },
  {
    id: '3',
    slug: 'premium-sneakers',
    name: 'Premium Sneakers',
    description: 'High-end sneakers with cutting-edge design and comfort',
    price: 199,
    category: 'shoe',
    color: 'Black',
    sizes: ['S', 'M', 'L', 'XL'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251012-WA0030.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0023.mp4', thumbnail: '/images/IMG-20251012-WA0030.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251012-WA0031.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0034.mp4', thumbnail: '/images/IMG-20251012-WA0031.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251012-WA0035.jpg' },
        { type: 'video', url: '/video/VID-20251012-WA0051.mp4', thumbnail: '/images/IMG-20251012-WA0035.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251012-WA0036.jpg' },
      ],
    },
    featured: true,
  },
  {
    id: '4',
    slug: 'designer-heels',
    name: 'Designer Heels',
    description: 'Luxury high heels with premium materials and craftsmanship',
    price: 449,
    category: 'shoe',
    color: 'Beige',
    sizes: ['S', 'M', 'L'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251012-WA0037.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251012-WA0038.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251012-WA0039.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251012-WA0040.jpg' },
      ],
    },
  },
  {
    id: '5',
    slug: 'evening-gown',
    name: 'Evening Gown',
    description: 'Stunning evening gown perfect for special occasions',
    price: 599,
    category: 'dress',
    color: 'Navy',
    sizes: ['S', 'M', 'L', 'XL'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251012-WA0041.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251012-WA0046.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251012-WA0048.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251012-WA0050.jpg' },
      ],
    },
  },
  {
    id: '6',
    slug: 'casual-summer-dress',
    name: 'Casual Summer Dress',
    description: 'Light and airy summer dress with modern patterns',
    price: 179,
    category: 'dress',
    color: 'Floral',
    sizes: ['S', 'M', 'L'],
    media: {
      S: [
        { type: 'image', url: '/images/IMG-20251018-WA0010.jpg' },
      ],
      M: [
        { type: 'image', url: '/images/IMG-20251018-WA0011.jpg' },
      ],
      L: [
        { type: 'image', url: '/images/IMG-20251018-WA0012.jpg' },
      ],
      XL: [
        { type: 'image', url: '/images/IMG-20251018-WA0010.jpg' },
      ],
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: 'dress' | 'shoe'): Product[] {
  return products.filter((p) => p.category === category);
}

