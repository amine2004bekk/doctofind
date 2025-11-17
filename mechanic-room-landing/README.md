# Mechanic Room - Landing Page

A modern, professional landing page for **Mechanic Room** automotive workshop, featuring a bold black, yellow, and white color scheme with video backgrounds and smooth animations.

## Features

- **Hero Section** with full-width video background
- **8 Service Cards** with individual video backgrounds
- **About Us** section with team profiles
- **Contact Form** with Google Maps integration
- **Fully Responsive** design for all devices
- **Smooth Animations** using AOS (Animate On Scroll)
- **Professional Typography** with Bebas Neue, Russo One, and Rajdhani fonts
- **Interactive Elements** with hover effects and transitions
- **Accessibility** features for keyboard navigation
- **Performance Optimized** with lazy loading

## Color Palette

- **Black**: `#0a0a0a`, `#1a1a1a` (Primary background)
- **Yellow**: `#FFD700`, `#FFC700` (Accent color)
- **White**: `#ffffff` (Text and contrast)
- **Gray**: `#cccccc`, `#666666` (Secondary text)

## Project Structure

```
mechanic-room-landing/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All custom styles
├── js/
│   └── main.js            # JavaScript functionality
└── assets/
    ├── videos/            # Video files
    │   ├── hero-mechanic.mp4
    │   ├── adblue-service.mp4
    │   ├── error-clearing.mp4
    │   ├── oil-change.mp4
    │   ├── dpf-service.mp4
    │   ├── egr-service.mp4
    │   ├── diagnostics.mp4
    │   ├── battery.mp4
    │   └── brakes.mp4
    └── images/            # Image files
        ├── workshop.jpg
        ├── team-1.jpg
        ├── team-2.jpg
        ├── team-3.jpg
        └── team-4.jpg
```

## Getting Started

### 1. Add Your Videos

Place your video files in the `assets/videos/` directory with the following names:

- `hero-mechanic.mp4` - Background video for hero section (mechanic work, diagnostics)
- `adblue-service.mp4` - AdBlue tank deactivation process
- `error-clearing.mp4` - Dashboard error clearing demonstration
- `oil-change.mp4` - Oil change/vidange process
- `dpf-service.mp4` - DPF cleaning/deactivation
- `egr-service.mp4` - EGR valve service
- `diagnostics.mp4` - OBD diagnostics demonstration
- `battery.mp4` - Battery replacement process
- `brakes.mp4` - Brake system maintenance

**Video Recommendations:**
- Format: MP4 (H.264 codec)
- Resolution: 1920x1080 (Full HD) or 1280x720 (HD)
- Duration: 10-30 seconds (looping)
- Size: Keep under 5MB per video for optimal loading
- Aspect Ratio: 16:9 for hero, flexible for service cards

**Where to Get Videos:**
- Record your own workshop footage
- Stock video sites: Pexels, Pixabay (free), or Envato Elements (premium)
- Hire a videographer for professional footage

### 2. Add Your Images

Place team photos and workshop images in `assets/images/`:

- `workshop.jpg` - Your workshop interior/exterior
- `team-1.jpg` through `team-4.jpg` - Team member photos

**Image Recommendations:**
- Format: JPG or WebP
- Team photos: 400x400px (square, 1:1 aspect ratio)
- Workshop image: 800x600px or larger
- Optimized and compressed for web

### 3. Customize Content

#### Update Google Maps Location

In `index.html`, find the Google Maps iframe (around line 580) and replace the `src` URL:

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your workshop address
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in the HTML

#### Update Contact Information

Search for these placeholders in `index.html` and replace:

- **Address**: "123 Automotive Street, Car City, CC 12345"
- **Phone**: "+1 (555) 123-4567" and "+1 (555) 987-6543"
- **Email**: "info@mechanicroom.com" and "support@mechanicroom.com"
- **Working Hours**: Update as needed

#### Customize Text Content

- **Hero section**: Update headline and sub-headline
- **About section**: Write your workshop's story
- **Team section**: Update names, roles, and bios
- **Services**: Modify service descriptions as needed

### 4. Configure Form Submission

The contact form currently shows a success notification without actually sending data. To connect it to a backend:

**Option A: Using a Form Service (Easiest)**

1. Sign up for a service like:
   - [Formspree](https://formspree.io/) (free tier available)
   - [Netlify Forms](https://www.netlify.com/products/forms/) (if hosting on Netlify)
   - [EmailJS](https://www.emailjs.com/) (send emails from JavaScript)

2. Update the form in `js/main.js` (around line 145):

```javascript
// Replace this section
try {
    // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });

    // With your form service endpoint:
    await fetch('YOUR_FORMSPREE_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    // Rest of the code...
}
```

**Option B: Custom Backend**

Create your own API endpoint and update the fetch URL in `js/main.js`.

### 5. Add Social Media Links

In `index.html`, find the social media links in the footer (around line 620) and update the `href` attributes:

```html
<a href="https://facebook.com/your-page" aria-label="Facebook">
<a href="https://instagram.com/your-profile" aria-label="Instagram">
<a href="https://twitter.com/your-handle" aria-label="Twitter">
<!-- etc. -->
```

## Deployment

### Option 1: Static Hosting (Recommended)

Deploy to any static hosting service:

**Netlify** (Free):
1. Push code to GitHub
2. Connect repository to Netlify
3. Deploy automatically

**Vercel** (Free):
1. Push code to GitHub
2. Import project in Vercel
3. Deploy with one click

**GitHub Pages** (Free):
1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Select branch and folder

### Option 2: Traditional Web Hosting

1. Upload all files via FTP to your hosting provider
2. Ensure the directory structure is maintained
3. Access via your domain

### Option 3: Firebase Hosting

Since your project already has Firebase configured:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize hosting
firebase init hosting

# Deploy
firebase deploy --only hosting
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Videos**: Use tools like HandBrake or FFmpeg to compress videos
2. **Compress Images**: Use TinyPNG or ImageOptim
3. **Enable Caching**: Configure your server to cache static assets
4. **Use a CDN**: Consider Cloudflare or similar for faster global delivery
5. **Lazy Loading**: The page already implements lazy loading for videos

## Customization Guide

### Change Colors

Edit CSS variables in `css/styles.css` (lines 20-30):

```css
:root {
    --color-black: #0a0a0a;      /* Main background */
    --color-dark: #1a1a1a;       /* Secondary background */
    --color-yellow: #FFD700;     /* Primary accent */
    --color-yellow-dark: #FFC700; /* Secondary accent */
    --color-white: #ffffff;      /* Text color */
    --color-gray: #cccccc;       /* Secondary text */
    --color-gray-dark: #666666;  /* Tertiary text */
}
```

### Change Fonts

Update font imports in `index.html` (line 11) and CSS variables in `css/styles.css` (lines 28-30).

### Add More Services

Copy a service card in `index.html` (around line 130) and paste it into the services grid. Update the content and add a corresponding video.

### Modify Animations

The page uses AOS library. Modify animation settings in `js/main.js` (lines 6-11) or add custom animations in `css/styles.css`.

## Troubleshooting

### Videos Not Playing

- Check file paths are correct
- Ensure videos are in MP4 format with H.264 codec
- Check video file sizes (should be optimized for web)
- Some browsers may block autoplay - this is expected behavior

### Animations Not Working

- Ensure AOS library is loaded (check browser console for errors)
- Check that `data-aos` attributes are present in HTML
- Verify JavaScript is enabled in browser

### Form Not Submitting

- Check browser console for JavaScript errors
- Verify form service endpoint is configured correctly
- Ensure all required fields have proper validation

### Mobile Menu Not Opening

- Check JavaScript console for errors
- Verify hamburger button event listener is working
- Test on different devices/browsers

## Credits

- **Fonts**: Google Fonts (Bebas Neue, Russo One, Rajdhani)
- **Icons**: Font Awesome 6.4.0
- **Animations**: AOS (Animate On Scroll) Library
- **Design**: Custom automotive theme

## License

This landing page template is provided as-is for the Mechanic Room workshop. Modify and use as needed for your business.

## Support

For questions or issues with this landing page:

- Check the troubleshooting section above
- Review the browser console for error messages
- Ensure all file paths are correct
- Verify all dependencies are loaded

## Future Enhancements

Consider adding:

- **Booking System Integration**: Connect to a scheduling platform
- **Live Chat**: Add customer support chat widget
- **Blog Section**: Share automotive tips and news
- **Customer Reviews**: Display testimonials with star ratings
- **Gallery**: Showcase before/after photos of work
- **Price Calculator**: Interactive tool for service estimates
- **Multi-language Support**: Reach a wider audience

---

**Built for Mechanic Room** - Professional automotive services you can trust.
