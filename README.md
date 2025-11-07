# CoreFit - Premium Fitness Website

A modern, responsive fitness website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Page** - Animated hero section with geometric backgrounds
- ℹ️ **About Page** - Company information, mission, and team
- 💰 **Pricing Page** - Membership plans and additional services
- ⭐ **Reviews Page** - Customer testimonials and success stories
- 📞 **Contact Page** - Contact form and business information

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Color Palette

The website uses a custom color palette:

- **Primary**: #737373
- **Primary Foreground**: #fafafa
- **Secondary**: #f5f5f5
- **Secondary Foreground**: #171717
- **Destructive**: #e7000b
- **Destructive Foreground**: #f5f5f5
- **Card Background**: #ffffff

## Project Structure

```
├── app/
│   ├── about/
│   ├── contact/
│   ├── pricing/
│   ├── reviews/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── HeroGeometric.tsx
│   └── Navigation.tsx
├── lib/
│   └── utils.ts
└── public/
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

The website is fully customizable:

- Colors can be modified in `tailwind.config.js`
- Content can be updated in each page component
- Animations can be adjusted in `HeroGeometric.tsx`
- Navigation items can be changed in `Navigation.tsx`

## License

This project is open source and available under the [MIT License](LICENSE).



