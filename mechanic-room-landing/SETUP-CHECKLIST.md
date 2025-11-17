# Mechanic Room Landing Page - Setup Checklist

Complete this checklist to get your landing page ready for launch.

## 📋 Pre-Launch Checklist

### 1. Videos (9 Required)

Location: `assets/videos/`

- [ ] `hero-mechanic.mp4` - Main hero background video (20-40 sec, under 10MB)
- [ ] `adblue-service.mp4` - AdBlue tank deactivation (10-20 sec, under 5MB)
- [ ] `error-clearing.mp4` - SOS/Error clearing process (10-20 sec, under 5MB)
- [ ] `oil-change.mp4` - Oil change/vidange (10-20 sec, under 5MB)
- [ ] `dpf-service.mp4` - DPF cleaning/deactivation (10-20 sec, under 5MB)
- [ ] `egr-service.mp4` - EGR valve service (10-20 sec, under 5MB)
- [ ] `diagnostics.mp4` - Engine diagnostics (10-20 sec, under 5MB)
- [ ] `battery.mp4` - Battery replacement (10-20 sec, under 5MB)
- [ ] `brakes.mp4` - Brake system maintenance (10-20 sec, under 5MB)

**Note**: See `VIDEO-GUIDE.md` for detailed video requirements and sources.

### 2. Images (5 Required)

Location: `assets/images/`

- [ ] `workshop.jpg` - Workshop photo (800x600px or larger)
- [ ] `team-1.jpg` - Team member 1 photo (400x400px, square)
- [ ] `team-2.jpg` - Team member 2 photo (400x400px, square)
- [ ] `team-3.jpg` - Team member 3 photo (400x400px, square)
- [ ] `team-4.jpg` - Team member 4 photo (400x400px, square)

### 3. Content Updates

#### Contact Information (in `index.html`)

- [ ] Update address (search for "123 Automotive Street")
- [ ] Update phone numbers (search for "+1 (555)")
- [ ] Update email addresses (search for "@mechanicroom.com")
- [ ] Update working hours (search for "Working Hours")

#### Google Maps

- [ ] Replace Google Maps embed with your location
  - Find the `<iframe>` tag in the Contact Section
  - Get your embed code from Google Maps
  - Replace the `src` URL

#### About Us Section

- [ ] Update company description (About Mechanic Room paragraph)
- [ ] Update years of experience ("10+ Years")
- [ ] Update customer statistics ("5000+ Cars", "98% Satisfaction")

#### Team Information

Update in `index.html` for each team member:

**Team Member 1:**
- [ ] Name (currently "John Martinez")
- [ ] Role (currently "Master Mechanic")
- [ ] Bio/description
- [ ] Photo

**Team Member 2:**
- [ ] Name (currently "Sarah Thompson")
- [ ] Role (currently "Diagnostic Specialist")
- [ ] Bio/description
- [ ] Photo

**Team Member 3:**
- [ ] Name (currently "Mike Anderson")
- [ ] Role (currently "Electronics Specialist")
- [ ] Bio/description
- [ ] Photo

**Team Member 4:**
- [ ] Name (currently "David Roberts")
- [ ] Role (currently "Engine Expert")
- [ ] Bio/description
- [ ] Photo

#### Service Descriptions

Review and customize each service description in `index.html`:

- [ ] AdBlue Tank Deactivation
- [ ] SOS Deactivation / Error Clearing
- [ ] Oil Change (Vidange)
- [ ] DPF Cleaning / Deactivation
- [ ] EGR Valve Cleaning / Deactivation
- [ ] Engine Diagnostics (OBD)
- [ ] Battery Replacement
- [ ] Brake System Maintenance

### 4. Social Media Links

Update social media URLs in footer (in `index.html`):

- [ ] Facebook URL
- [ ] Instagram URL
- [ ] Twitter URL
- [ ] LinkedIn URL
- [ ] YouTube URL

### 5. Form Configuration

- [ ] Choose a form service (Formspree, EmailJS, Netlify Forms, or custom)
- [ ] Sign up and get API endpoint
- [ ] Update form submission code in `js/main.js` (line ~145)
- [ ] Test form submission
- [ ] Verify email delivery

### 6. SEO & Meta Tags

Update in `index.html` `<head>` section:

- [ ] Page title (currently "Mechanic Room | Professional Auto Repair & Diagnostics")
- [ ] Meta description
- [ ] Add favicon.ico file
- [ ] Add Open Graph tags for social sharing (optional)

### 7. Legal Pages (Optional but Recommended)

- [ ] Create Privacy Policy page
- [ ] Create Terms of Service page
- [ ] Update footer links to point to these pages

### 8. Testing

#### Functionality Testing

- [ ] All navigation links work
- [ ] Mobile menu opens and closes
- [ ] "Book Now" buttons link to contact form
- [ ] All service cards display correctly
- [ ] Contact form validates input
- [ ] Contact form submits successfully
- [ ] Map shows correct location
- [ ] Scroll-to-top button works
- [ ] Social media links work

#### Visual Testing

- [ ] Hero section displays correctly
- [ ] All videos play (or fallback works)
- [ ] Images load properly
- [ ] Colors match brand (black/yellow/white)
- [ ] Typography is readable
- [ ] Buttons have hover effects
- [ ] Animations work smoothly

#### Responsive Testing

Test on these devices/sizes:

- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Large Mobile (414x896)

Test on these browsers:

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

#### Performance Testing

- [ ] Page loads in under 3 seconds
- [ ] Videos are optimized (under 5MB each)
- [ ] Images are optimized
- [ ] No console errors (F12 → Console)
- [ ] Lighthouse score above 80 (Performance)

### 9. Deployment

Choose a hosting option:

- [ ] **Option A**: Netlify (recommended for beginners)
  - [ ] Create account
  - [ ] Connect GitHub repo
  - [ ] Deploy
  - [ ] Configure custom domain

- [ ] **Option B**: Vercel
  - [ ] Create account
  - [ ] Import project
  - [ ] Deploy
  - [ ] Configure custom domain

- [ ] **Option C**: GitHub Pages
  - [ ] Push to GitHub
  - [ ] Enable Pages in settings
  - [ ] Configure custom domain

- [ ] **Option D**: Traditional hosting
  - [ ] Upload via FTP
  - [ ] Test live site
  - [ ] Configure domain

### 10. Post-Launch

- [ ] Test live site on all devices
- [ ] Share on social media
- [ ] Submit to Google Search Console
- [ ] Set up Google Analytics (optional)
- [ ] Monitor form submissions
- [ ] Collect user feedback

## 🚀 Quick Start Commands

### If Using Git

```bash
# Initialize git repository
cd mechanic-room-landing
git init
git add .
git commit -m "Initial commit: Mechanic Room landing page"

# Push to GitHub (create repo first)
git remote add origin https://github.com/yourusername/mechanic-room.git
git push -u origin main
```

### If Using Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy --only hosting
```

## ⚡ Priority Tasks

If you're short on time, focus on these essential items first:

### High Priority (Must Have)
1. ✅ Add at least the hero video
2. ✅ Update contact information
3. ✅ Update Google Maps location
4. ✅ Configure contact form
5. ✅ Test on mobile devices

### Medium Priority (Should Have)
1. ⚠️ Add service videos
2. ⚠️ Update team information
3. ⚠️ Add team photos
4. ⚠️ Customize service descriptions
5. ⚠️ Update social media links

### Low Priority (Nice to Have)
1. 💡 Optimize all videos
2. 💡 Add additional team members
3. 💡 Create more detailed service pages
4. 💡 Add customer testimonials
5. 💡 Implement booking system

## 📞 Support Resources

- **README.md** - Complete setup guide
- **VIDEO-GUIDE.md** - Video requirements and optimization
- **Developer Console** (F12) - Check for errors

## 🎯 Success Criteria

Your landing page is ready to launch when:

- ✅ All links work correctly
- ✅ Contact information is accurate
- ✅ Form submissions work
- ✅ Page loads quickly (under 3 seconds)
- ✅ Mobile responsive
- ✅ No console errors
- ✅ Videos display (or fallback works)
- ✅ Professional appearance maintained

## 🔄 Maintenance Tasks

After launch, schedule regular updates:

### Weekly
- Check form submissions
- Test all functionality

### Monthly
- Update service offerings
- Add new team members
- Refresh content

### Quarterly
- Review and optimize videos
- Update testimonials
- Check performance metrics
- Review and improve SEO

---

**Estimated Setup Time**: 4-8 hours (depending on video availability)

**Questions?** Review the README.md and VIDEO-GUIDE.md files for detailed instructions.

Good luck with your Mechanic Room landing page! 🔧✨
