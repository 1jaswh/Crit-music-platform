# Crit Music Platform - Icon System

This directory contains all the icons and images for the Crit music platform.

## Available Icons

### Main Icons
- **`favicon.svg`** - Main favicon (32x32) with musical notes and treble clef
- **`app-icon.svg`** - Large app icon (128x128) for app stores and larger displays
- **`logo.svg`** - Horizontal logo with "Crit" text and musical elements

### UI Icons (in `/icons/` folder)
- **`play.svg`** - Play button for audio controls
- **`pause.svg`** - Pause button for audio controls
- **`cart.svg`** - Shopping cart icon
- **`user.svg`** - User profile icon

## Usage in React Components

```jsx
// Using the logo in header
<img src="/logo.svg" alt="Crit Music Platform" />

// Using icons in components
<img src="/icons/play.svg" alt="Play" />
<img src="/icons/cart.svg" alt="Shopping Cart" />
```

## Icon Features

- **SVG Format**: All icons are vector-based for crisp display at any size
- **Consistent Design**: Uses the Crit brand colors (#6366f1, #4f46e5)
- **Musical Theme**: Incorporates musical notes, treble clefs, and audio elements
- **Responsive**: Icons scale perfectly on all devices
- **Accessible**: Includes proper alt text and semantic meaning

## Brand Colors

- Primary: `#6366f1` (Indigo)
- Secondary: `#4f46e5` (Darker Indigo)
- Accent: `#3730a3` (Deep Indigo)
- Text: `#6b7280` (Gray)

## PWA Support

The `manifest.json` file enables Progressive Web App features:
- App can be installed on mobile devices
- Icons display properly in app launchers
- Consistent branding across platforms

## Customization

To modify icons:
1. Edit the SVG files directly
2. Maintain the viewBox dimensions
3. Keep the gradient definitions for consistency
4. Test at different sizes to ensure quality
