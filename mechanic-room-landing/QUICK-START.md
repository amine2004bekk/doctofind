# 🚀 Quick Start Guide - Mechanic Room Landing Page

Welcome! Your professional landing page is ready. Follow these simple steps to launch.

## ⚡ Fastest Way to Get Started (5 Minutes)

### Step 1: Open the Page

Just open `index.html` in your web browser:

- **Windows**: Double-click `index.html`
- **Mac**: Right-click `index.html` → Open With → Browser
- **Linux**: Right-click `index.html` → Open With → Browser

The page will work immediately with fallback styling for missing videos.

### Step 2: Update Your Contact Info

Open `index.html` in any text editor and search for these:

1. **Phone**: Replace `+1 (555) 123-4567` with your real number
2. **Email**: Replace `info@mechanicroom.com` with your real email
3. **Address**: Replace `123 Automotive Street, Car City, CC 12345` with your address

Save the file and refresh your browser.

### Step 3: Deploy Online (Free)

**Option A: Using Netlify Drop** (Easiest - No Sign Up Required)

1. Go to https://app.netlify.com/drop
2. Drag the entire `mechanic-room-landing` folder onto the page
3. Get your live URL instantly!

**Option B: Using GitHub + Netlify** (Best for Updates)

1. Create a free GitHub account if you don't have one
2. Create a new repository
3. Upload all files to the repository
4. Go to https://netlify.com and sign up
5. Click "New site from Git"
6. Connect your GitHub repo
7. Click "Deploy site"
8. Your site is live!

---

## 📁 What You Got

```
mechanic-room-landing/
├── index.html                    # Main page (open this!)
├── css/styles.css               # All the styling
├── js/main.js                   # Interactive features
├── assets/
│   ├── videos/                  # Put your videos here
│   └── images/                  # Put your images here
├── README.md                    # Full documentation
├── VIDEO-GUIDE.md              # How to add videos
├── SETUP-CHECKLIST.md          # Complete setup tasks
└── QUICK-START.md              # This file
```

## 🎨 Features Included

✅ **Hero Section** - Eye-catching header with your main message
✅ **8 Service Cards** - Each showcasing a different service
✅ **About Us** - Tell your story with team profiles
✅ **Contact Form** - Let customers reach you easily
✅ **Google Maps** - Show your location
✅ **Mobile Responsive** - Perfect on all devices
✅ **Smooth Animations** - Professional scroll effects
✅ **Black/Yellow/White Theme** - Bold automotive styling

## 📝 Next Steps

### Immediate (Do Today)
1. ✅ Update contact information
2. ✅ Replace Google Maps with your location
3. ✅ Test contact form

### This Week
1. 📹 Add videos (see VIDEO-GUIDE.md)
2. 🖼️ Add team photos
3. ✏️ Customize service descriptions
4. 🌐 Deploy online

### This Month
1. 📊 Connect form to email
2. 📱 Add social media links
3. 🔍 Optimize for search engines
4. 📈 Track with analytics

## 🎥 About Videos

The page is designed for **9 videos**:
- 1 hero background video
- 8 service videos (one for each service card)

**Don't have videos yet?** No problem!

- The page works perfectly without videos
- Fallback backgrounds automatically appear
- Add videos later when ready

**Where to get videos:**
- Record your own workshop (best!)
- Use free stock videos from Pexels or Pixabay
- See VIDEO-GUIDE.md for detailed instructions

## 🛠️ Customize It

### Change Colors

Open `css/styles.css` and find (around line 20):

```css
:root {
    --color-black: #0a0a0a;      /* Change this */
    --color-yellow: #FFD700;     /* Change this */
    --color-white: #ffffff;      /* Change this */
}
```

### Update Google Maps

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your address
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. In `index.html`, find the map section (search for "google.com/maps")
6. Replace the iframe

### Connect Contact Form

The form currently shows a success message but doesn't send emails.

**Easy Solution - Use Formspree (Free):**

1. Go to https://formspree.io
2. Sign up free
3. Create a new form
4. Copy your form endpoint
5. Open `js/main.js`
6. Find line ~145 (contact form section)
7. Replace the comment with:

```javascript
await fetch('YOUR_FORMSPREE_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

## 📱 Test on Mobile

1. On your phone's browser, go to your local IP:
   - Find your computer's IP address
   - On Windows: Run `ipconfig` in Command Prompt
   - On Mac/Linux: Run `ifconfig` in Terminal
   - Look for something like `192.168.1.XXX`

2. Use a simple web server:
```bash
# If you have Python installed:
cd mechanic-room-landing
python -m http.server 8000

# Then visit on your phone:
# http://YOUR_IP_ADDRESS:8000
```

3. Or just deploy and test the live site!

## 🆘 Troubleshooting

### Page looks broken
- Make sure all files are in the correct folders
- Check that CSS and JS files are in their folders
- Open browser console (F12) and look for errors

### Videos not showing
- This is normal! Videos are optional
- Page will show gradient backgrounds instead
- Add videos when you're ready (see VIDEO-GUIDE.md)

### Form not working
- Form needs to be connected to an email service
- Use Formspree (easiest) or another service
- See "Connect Contact Form" section above

### Can't deploy
- Try Netlify Drop (no account needed)
- Or follow the GitHub + Netlify method
- See README.md for more deployment options

## 📞 Need Help?

Check these files in order:

1. **QUICK-START.md** (you are here) - Basic setup
2. **SETUP-CHECKLIST.md** - Complete task list
3. **VIDEO-GUIDE.md** - Everything about videos
4. **README.md** - Full documentation

## ✨ Pro Tips

💡 **Start Simple**: Launch with just contact info updated, add videos later

💡 **Use Real Photos**: Customers trust authentic workshop photos more than stock images

💡 **Test Everything**: Click every button and link before launching

💡 **Mobile First**: Most visitors will be on phones - test there first!

💡 **Collect Feedback**: Ask friends/customers to try the site and report issues

## 🎯 Success Checklist

Before you consider it "done":

- [ ] Contact info is correct
- [ ] All links work
- [ ] Form submits successfully
- [ ] Map shows right location
- [ ] Looks good on mobile
- [ ] No broken images
- [ ] Social media links updated (or removed if not using)

## 🚀 You're Ready!

That's it! You now have a professional landing page for Mechanic Room.

**Time to launch:** 5-30 minutes (depending on customization)

**Your website will:**
- Look professional
- Work on all devices
- Load fast
- Attract customers
- Be easy to update

---

**Built with ❤️ for Mechanic Room**

Questions? Check the other documentation files or test the page first - most questions answer themselves once you see it in action!

Good luck! 🔧✨
