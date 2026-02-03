# Portfolio Website

A modern, responsive portfolio website built with React and Vite. Inspired by [Brittany Chiang's](https://brittanychiang.com) portfolio design with a unique purple/violet SaaS-inspired theme.

## ✨ Features

- **Modern SaaS Design** - Clean, professional aesthetic with a purple/violet gradient theme
- **Smooth Animations** - Powered by Framer Motion for elegant transitions and interactions
- **Fully Responsive** - Works beautifully on all devices
- **Performance Optimized** - Built with Vite for lightning-fast development and builds
- **Customizable** - Easy to personalize with your own content

## 🛠️ Tech Stack

- **React** - UI Library
- **Vite** - Build Tool
- **Framer Motion** - Animation Library
- **CSS Variables** - Theming
- **Google Fonts** - Inter & Space Grotesk

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 📁 Project Structure

```
src/
├── components/
│   ├── About.jsx          # About section
│   ├── Contact.jsx        # Contact section
│   ├── EmailSidebar.jsx   # Email sidebar
│   ├── Experience.jsx     # Work experience section
│   ├── Footer.jsx         # Footer component
│   ├── Hero.jsx           # Hero/landing section
│   ├── Loader.jsx         # Initial loading animation
│   ├── Navbar.jsx         # Navigation bar
│   ├── Projects.jsx       # Projects showcase
│   └── SocialSidebar.jsx  # Social links sidebar
├── App.jsx                # Main app component
├── App.css                # App-level styles
├── index.css              # Global styles & CSS variables
└── main.jsx               # Entry point
```

## 🎨 Customization

### Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --color-accent-primary: #8B5CF6;    /* Main accent color */
  --color-accent-secondary: #A78BFA;  /* Secondary accent */
  --color-accent-gradient: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);
}
```

### Content

Update the following files with your information:

1. **Hero.jsx** - Your name, tagline, and introduction
2. **About.jsx** - Your bio and skills
3. **Experience.jsx** - Your work history
4. **Projects.jsx** - Your featured and other projects
5. **Contact.jsx** - Your email
6. **SocialSidebar.jsx** - Your social media links
7. **EmailSidebar.jsx** - Your email address

### Images

Replace the placeholder image in the About section with your photo by updating `About.jsx`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Credits

Design inspired by [Brittany Chiang](https://brittanychiang.com)
