# NASA Space Apps Challenge - Kerala 2025

![NASA Space Apps Kerala](public/assets/logo.png)

A modern, responsive landing page for the NASA Space Apps Challenge – Kerala edition, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[View Live Demo](https://nasakerala.vercel.app) *(Deploy to Vercel and update this link)*

## ✨ Features

- **Modern Design**: Clean, minimal, space-tech + Kerala fusion style
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **Interactive Elements**: Smooth animations with Framer Motion
- **Registration System**: Integrated Web3Forms for event registration
- **Dynamic Content**: Countdown timer, scrolling carousels, and more
- **Performance Optimized**: Fast loading with Next.js optimizations

## 📱 Screenshots

![Hero Section](https://via.placeholder.com/800x400?text=Hero+Section)
![Registration](https://via.placeholder.com/800x400?text=Registration+Section)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: Web3Forms
- **Deployment**: Vercel *(recommended)*

## 📋 Sections

- **Hero**: Dynamic space background with animated text
- **About**: Event overview and mission
- **Sponsor Carousel**: Tiered sponsor showcase with continuous scrolling
- **Themes**: Challenge themes with "Coming Soon" indicators
- **How It Works**: Step-by-step process visualization
- **Upcoming Events**: Pre-event activities and workshops
- **Location**: Venue information for Pala and Kannur with registration forms
- **Schedule**: Event timeline with countdown
- **Previous Events**: Gallery of past events
- **Hosted By**: ADC Community information
- **Call to Action**: Sponsorship opportunities
- **Footer**: Contact information and social links

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/udhayk7/nasakerala.git
cd nasakerala
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Registration System

The site uses Web3Forms for registration with:
- Separate forms for Pala and Kannur locations
- Form data sent to designated email
- Google Apps Script integration for automatic data extraction to Google Sheets
- WhatsApp group redirect after successful submission

### Setting up Google Apps Script

1. Create a new Google Apps Script project
2. Copy the script from `public/GoogleAppScript-FormToSheets.js`
3. Follow the setup instructions in `public/GoogleAppScript-Setup-Instructions.md`
4. Set up triggers to automatically process incoming emails

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### Web3Forms Setup

1. Register at [Web3Forms](https://web3forms.com/)
2. Replace the access key in the LocationSection component

## 📱 WhatsApp Integration

The site includes:
- Floating WhatsApp button for community access
- WhatsApp redirect after form submission
- "Become a Sponsor" button with direct WhatsApp contact

## 🎨 Customization

### Colors

The main colors are defined in `tailwind.config.ts`:
- Primary Background: #000000 (Black)
- Primary Text: #FFFFFF (White)
- Accent: #FC3D21 (NASA Red)

### Images

- Replace placeholder images in `public/assets/`
- Update external image domains in `next.config.mjs` if needed

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Credits

- Designed and developed by [ADC Community](https://algondevelopercommunity.com/)
- NASA Space Apps Challenge [Official Website](https://www.spaceappschallenge.org/)

---

For questions or support, contact: [contact@example.com](mailto:contact@example.com)