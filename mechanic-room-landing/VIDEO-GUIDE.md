# Video Implementation Guide

This guide will help you add videos to your Mechanic Room landing page.

## Quick Start

### Option 1: Use Placeholder Videos (For Testing)

You can use free stock videos from these sources while you prepare your own content:

1. **Pexels Videos** - https://www.pexels.com/videos/
2. **Pixabay Videos** - https://pixabay.com/videos/
3. **Coverr** - https://coverr.co/

**Search terms to use:**
- "mechanic working"
- "car repair"
- "auto diagnostics"
- "oil change"
- "car engine"
- "automotive service"
- "brake repair"
- "car battery"

### Option 2: Use Your Own Videos

Record videos of your actual workshop and services. This builds trust and shows real work.

## Video Requirements

### Technical Specifications

| Video | Recommended Specs |
|-------|------------------|
| **Format** | MP4 (H.264 codec) |
| **Resolution** | 1920x1080 (Full HD) or 1280x720 (HD) |
| **Aspect Ratio** | 16:9 |
| **Frame Rate** | 30fps or 60fps |
| **Duration** | 10-30 seconds (will loop) |
| **File Size** | Under 5MB per video (optimized) |
| **Audio** | Not needed (videos are muted) |

### File Names Required

```
assets/videos/
├── hero-mechanic.mp4      (Main background video)
├── adblue-service.mp4     (AdBlue tank service)
├── error-clearing.mp4     (Dashboard error clearing)
├── oil-change.mp4         (Oil change process)
├── dpf-service.mp4        (DPF cleaning)
├── egr-service.mp4        (EGR valve service)
├── diagnostics.mp4        (OBD diagnostics)
├── battery.mp4            (Battery replacement)
└── brakes.mp4             (Brake maintenance)
```

## Video Optimization

### Why Optimize?

- **Faster Loading**: Smaller files load quicker
- **Better Experience**: Users don't wait for videos to buffer
- **Lower Bandwidth**: Save on hosting costs
- **Mobile Friendly**: Essential for mobile users

### How to Optimize Videos

#### Method 1: Using HandBrake (Free, Easy)

1. Download HandBrake: https://handbrake.fr/
2. Open your video file
3. Select these settings:
   - **Preset**: "Fast 1080p30" or "Fast 720p30"
   - **Format**: MP4
   - **Video Codec**: H.264
   - **Quality**: RF 23-28 (higher number = smaller file)
   - **Audio**: Remove audio track (not needed)
4. Start encoding

#### Method 2: Using FFmpeg (Command Line)

```bash
# Install FFmpeg first (https://ffmpeg.org/)

# Optimize video to under 5MB
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset fast -vf scale=1280:720 -an output.mp4

# For hero video (higher quality)
ffmpeg -i input.mp4 -c:v libx264 -crf 25 -preset fast -vf scale=1920:1080 -an hero-mechanic.mp4

# For service videos (smaller size)
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset fast -vf scale=1280:720 -an service-video.mp4
```

#### Method 3: Online Tools

- **CloudConvert** - https://cloudconvert.com/
- **Online-Convert** - https://www.online-convert.com/
- **Clideo** - https://clideo.com/

Settings to use:
- Format: MP4
- Codec: H.264
- Resolution: 1280x720 or 1920x1080
- Compression: Medium to High

## Video Content Suggestions

### Hero Video (hero-mechanic.mp4)

**Content Ideas:**
- Wide shot of your workshop with mechanics working
- Close-up of diagnostic equipment in use
- Car on lift with mechanic underneath
- Time-lapse of repair process
- Montage of different services

**Duration**: 20-40 seconds
**Style**: Professional, clean, well-lit

### Service Videos

#### AdBlue Service (adblue-service.mp4)
- Mechanic accessing AdBlue tank
- Filling or servicing AdBlue system
- Diagnostic tool showing AdBlue levels

#### Error Clearing (error-clearing.mp4)
- OBD scanner plugged into car
- Dashboard showing warning lights
- Computer screen with diagnostic software
- Warning lights turning off

#### Oil Change (oil-change.mp4)
- Oil draining from engine
- New oil filter installation
- Fresh oil being poured
- Oil level check

#### DPF Service (dpf-service.mp4)
- DPF filter removal
- Cleaning process
- Diagnostic equipment
- Before/after comparison

#### EGR Valve Service (egr-service.mp4)
- EGR valve location in engine
- Removal process
- Cleaning or replacement
- Testing after installation

#### Diagnostics (diagnostics.mp4)
- OBD scanner in use
- Computer showing diagnostic data
- Mechanic analyzing results
- Various diagnostic tools

#### Battery Service (battery.mp4)
- Battery testing equipment
- Old battery removal
- New battery installation
- Terminal connection

#### Brake Service (brakes.mp4)
- Brake pad inspection
- Rotor measurement
- Brake pad replacement
- Brake system bleeding

## Recording Your Own Videos

### Equipment Needed

**Minimum:**
- Smartphone with good camera (iPhone, Samsung, etc.)
- Good lighting (natural light or workshop lights)
- Steady hands or basic tripod

**Recommended:**
- DSLR or mirrorless camera
- Video tripod
- Additional LED lights
- External microphone (for other uses, not needed for website)

### Filming Tips

1. **Lighting**
   - Film during daytime for natural light
   - Use workshop lights to eliminate shadows
   - Avoid filming directly into bright lights

2. **Framing**
   - Keep the action in the center
   - Leave some space around edges
   - Use landscape orientation (horizontal)

3. **Stability**
   - Use a tripod or stable surface
   - Lean against something if handheld
   - Keep movements slow and smooth

4. **Content**
   - Show actual work being done
   - Include close-ups of tools and parts
   - Feature your real mechanics
   - Keep it authentic and professional

5. **Duration**
   - Record 20-40 second clips
   - Capture multiple angles
   - Record extra footage for options

### Safety & Legal

- ✅ Get permission from mechanics appearing on camera
- ✅ Ensure customer vehicles are not identifiable (license plates)
- ✅ Follow workshop safety protocols while filming
- ✅ Don't film proprietary techniques if applicable

## Fallback Options

### If You Don't Have Videos Yet

The page will still work without videos. The design includes:

1. **Gradient backgrounds** - Automatic fallback styling
2. **Service icons** - Visible without videos
3. **Text content** - Fully readable
4. **Professional appearance** - Maintains quality

### Temporary Solutions

**Option A: Static Images**

Convert your videos to static images as a temporary solution:

```html
<!-- Replace video tag with img tag -->
<img src="assets/images/service-adblue.jpg" alt="AdBlue Service" class="service-video">
```

**Option B: YouTube/Vimeo Embed**

If you have videos on YouTube or Vimeo, you can embed them instead.

## Testing Your Videos

### Checklist

- [ ] All 9 videos are in `assets/videos/` folder
- [ ] File names match exactly (case-sensitive)
- [ ] Each video is under 5MB
- [ ] Videos are in MP4 format
- [ ] Videos play in browser (test with Chrome/Firefox)
- [ ] Videos loop smoothly (no jarring end)
- [ ] Content is clear and professional
- [ ] Lighting is adequate
- [ ] Videos are horizontally oriented

### Browser Testing

Test your videos in:
- ✅ Chrome (desktop)
- ✅ Firefox (desktop)
- ✅ Safari (Mac/iPhone)
- ✅ Edge (Windows)
- ✅ Chrome Mobile (Android)

### Performance Testing

1. Open browser DevTools (F12)
2. Go to Network tab
3. Reload page
4. Check video file sizes
5. Verify loading times are acceptable

**Target Load Times:**
- Hero video: Under 2 seconds
- Service videos: Load as needed (lazy loading)

## Common Issues & Solutions

### Video Not Playing

**Problem**: Black screen or broken video icon

**Solutions**:
- Check file path is correct
- Ensure video is in MP4 format
- Try re-encoding with HandBrake
- Check browser console for errors

### Video Too Large

**Problem**: Page loads slowly

**Solutions**:
- Compress video more aggressively (higher CRF value)
- Reduce resolution to 720p
- Shorten video duration
- Use more efficient encoding settings

### Video Quality Poor

**Problem**: Pixelated or blurry video

**Solutions**:
- Use higher quality source footage
- Reduce compression (lower CRF value)
- Increase resolution (if file size allows)
- Ensure proper lighting when filming

### Video Not Looping Smoothly

**Problem**: Noticeable jump when video restarts

**Solutions**:
- Edit video to have seamless loop
- Match first and last frames
- Use video editing software to create loop
- Choose naturally looping content

## Video Editing Tools

### Free Options

- **DaVinci Resolve** - Professional-grade, free
- **OpenShot** - Simple, open-source
- **Shotcut** - Cross-platform, user-friendly
- **iMovie** - Mac users only
- **Windows Video Editor** - Built into Windows 10/11

### Paid Options

- **Adobe Premiere Pro** - Industry standard
- **Final Cut Pro** - Mac professional tool
- **Filmora** - Beginner-friendly

## Resources & Downloads

### Video Compression
- HandBrake: https://handbrake.fr/
- FFmpeg: https://ffmpeg.org/
- Wondershare UniConverter: https://videoconverter.wondershare.com/

### Free Stock Videos
- Pexels: https://www.pexels.com/videos/
- Pixabay: https://pixabay.com/videos/
- Coverr: https://coverr.co/
- Videvo: https://www.videvo.net/
- Videezy: https://www.videezy.com/

### Learning Resources
- YouTube: Search "how to optimize videos for web"
- FFmpeg Documentation: https://ffmpeg.org/documentation.html
- HandBrake Guide: https://handbrake.fr/docs/

## Need Help?

If you encounter issues:

1. Check the troubleshooting section above
2. Verify file names and paths exactly match
3. Test videos in browser directly
4. Check browser console (F12) for errors
5. Try with a different video file first

---

**Remember**: Start simple! You can always upgrade your videos later. Even simple, authentic footage of your actual work is better than no video at all.
