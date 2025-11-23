# Quick Start Guide

## 🚀 Start the Development Server

Run the following command to start the Next.js development server:

```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

## 📋 Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features Implemented

✅ **Full-Screen Video Hero** - Homepage with cinematic autoplay video  
✅ **Size-Based Media Switching** - Product images/videos change when size is selected  
✅ **Hover Video Playback** - Videos auto-play on hover in product cards  
✅ **Smooth Animations** - Framer Motion powered transitions  
✅ **Premium UI** - Glass effects, modern cards, rounded corners  
✅ **Responsive Design** - Mobile-first layout  
✅ **Product Pages** - Dynamic product pages with media galleries  
✅ **Category Pages** - Separate pages for dresses and shoes  

## 📁 Project Structure

- `/app` - Next.js App Router pages
- `/components` - React components
- `/lib` - Utilities and product data
- `/public/images` - Product images
- `/public/video` - Product videos

## 🎨 Customization

1. **Add Products**: Edit `lib/products.ts`
2. **Change Colors**: Edit `app/globals.css` CSS variables
3. **Modify Animations**: Adjust Framer Motion props in components
4. **Update Styles**: Modify Tailwind classes in components

## 🔧 Next Steps

1. Connect to a database (Supabase/Prisma)
2. Add Stripe for checkout
3. Implement user authentication
4. Add search functionality
5. Connect to video hosting service (Cloudflare Stream/Vimeo)

