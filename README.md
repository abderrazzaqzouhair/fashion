# Premium E-Commerce Website

A modern, premium e-commerce website built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Shadcn UI. Features a cinematic shopping experience with full-screen videos, smooth animations, and advanced product interactions.

## 🚀 Features

- **Premium Design**: Luxury, minimal, futuristic aesthetic inspired by Apple, Nike, Balenciaga, and Moncler Genius
- **Full-Screen Videos**: Cinematic hero sections with autoplay videos
- **Size-Based Media Switching**: Product images/videos automatically change when size is selected
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Video Support**: Auto-play on hover, full-screen hero videos, 360° rotation support
- **Responsive Design**: Mobile-first layout with app-like transitions
- **Modern Stack**: Next.js 14 App Router, TypeScript, Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Shadcn UI (Radix UI)
- **Icons**: Lucide React

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Homepage with full-screen video hero
│   ├── product/[slug]/       # Product detail page with size-based media
│   ├── dresses/              # Dresses category page
│   ├── shoes/                # Shoes category page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # Shadcn UI components
│   ├── ProductCard.tsx       # Product card with hover video
│   ├── MediaGallery.tsx      # Dynamic media gallery with size switching
│   ├── SizeSelector.tsx      # Size selector component
│   └── Header.tsx            # Sticky header with glass effect
├── lib/
│   ├── products.ts           # Product data and utilities
│   └── utils.ts              # Utility functions
├── images/                   # Product images
└── video/                    # Product videos
```

## 🎨 Key Features

### Size-Based Media Switching
When a user changes the product size (S, M, L, XL), the product image/video automatically changes. Each size has its own set of media with smooth fade transitions.

### Video Features
- Auto-play on hover in product cards
- Full-screen hero videos on product pages
- Smooth fade transitions when switching videos
- Preloading for fast switching

### Animations
- Smooth page transitions
- Parallax scroll effects
- Floating elements with subtle motion
- Micro-interactions on buttons and cards

## 🎯 Usage

### Adding Products
Edit `lib/products.ts` to add new products. Each product must include:
- Basic info (name, description, price, etc.)
- Media for each size (images and/or videos)
- Available sizes

### Customizing Styles
- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Inline Tailwind classes

## 📝 Notes

- Product images should be placed in the `images/` directory
- Product videos should be placed in the `video/` directory
- Update product data in `lib/products.ts` to match your media files

## 🔮 Future Enhancements

- Stripe integration for checkout
- Supabase/Prisma for database
- Cloudflare Stream or Vimeo for video hosting
- AI product recommendations
- Advanced search with suggestions
- User authentication and wishlist persistence

## 📄 License

MIT

