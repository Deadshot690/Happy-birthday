# AYUSHUU ORIGINALS

A cinematic, story-driven static web experience created for Ayushuu. This project is designed to feel like a premium streaming landing page with a warm, personal, celebratory aesthetic — blending a welcome intro video, profile selection, hero storytelling section, and a curated media gallery.

This project is intentionally lightweight and easy to edit. It does not require a framework, package installation, or a build pipeline. Everything runs as a simple static site using HTML, CSS, and JavaScript.

## Overview

This website is structured like a themed media experience:

- Intro video appears first on load
- Users transition into a profile selection screen
- A hero section introduces the story behind Ayushuu
- Curated cards display images and videos in themed sections
- Clicking any card opens a larger media preview or video player

The site was designed to feel polished, romantic, cinematic, and personal while staying simple enough for direct editing by hand.

## Features

- Full-screen intro video experience
- Profile card selection flow
- Cinematic hero image section
- Curated gallery sections with captions
- Reusable media modal for photos and videos
- Responsive layout for desktop and smaller screens
- Fully static and dependency-free setup
- Easy asset swapping for photos and videos

## Project Structure

```text
Netfflix/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   └── videos/
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── sections.js
└── .gitignore
```

### File roles

- `index.html` — main page structure, layout containers, modal structure, and app shell
- `css/style.css` — all design rules, layouts, animations, colors, typography, and media sizing
- `js/script.js` — page logic, profile flow, modal handling, and card rendering
- `js/sections.js` — curated section data, captions, video/image metadata, and gallery organization
- `assets/images/` — all local image files used by the app
- `assets/videos/` — all local video files used by the intro and gallery

## Prerequisites

You only need:

- A browser
- A local HTTP server (Python is recommended)
- The project files in this folder

No Node.js, npm, React, or build tools are required.

## Run Locally

From the project root, run:

```bash
cd "C:\Users\juned\OneDrive\Documents\GitHub\Netfflix"
python -m http.server 8000
```

Then open this in your browser:

```text
http://localhost:8000
```

You can also use port 5500 if preferred:

```bash
python -m http.server 5500
```

Then visit:

```text
http://localhost:5500
```

## How to Customize the Site

### 1) Replace the intro video

The intro video is usually referenced in the JavaScript logic or HTML embed path. To change it:

- Place your new video in `assets/videos/`
- Update the file path in the relevant script or markup section
- Keep the same naming style as the existing video references

Example:

```js
const introVideo = "assets/videos/your-video.mp4";
```

### 2) Change hero image

The hero section uses a visual background image. You can update it in the CSS or by changing the image path used in the hero block.

Typical hero styling pattern:

```css
.hero {
  background-image: url("../assets/images/your-image.jpg");
}
```

### 3) Update gallery content

The gallery rows and captions are managed in:

- `js/sections.js`

This file contains the section data, including:

- section title
- card captions
- media type (image or video)
- source path
- matching labels

If you want to change text, reorder rows, or swap images/videos, edit this file.

### 4) Replace images

All site media lives in:

- `assets/images/`
- `assets/videos/`

To swap media:

- Add the new file to the correct folder
- Rename it consistently or update the reference path in the data file
- Refresh the browser

### 5) Change visual styling

All layout, color, spacing, card polish, typography, and responsive behavior live in:

- `css/style.css`

This is the main file to edit if you want to change:

- card shape and size
- shadows and hover effects
- spacing between sections
- text color and typography
- responsive behavior on tablet/mobile
- hero fit or cropping style

## Recommended Content Editing Workflow

If you want to make future updates cleanly, use this order:

1. Replace assets in `assets/images/` or `assets/videos/`
2. Update the correct entries in `js/sections.js`
3. Adjust styling in `css/style.css` if needed
4. Refresh the browser and test locally

## Deployment

This is a static website, so deployment is straightforward.

### Option 1: GitHub Pages

1. Push the project to a GitHub repository
2. Open the repository on GitHub
3. Go to `Settings` → `Pages`
4. Set source to `Deploy from a branch`
5. Choose `main` and `/root`
6. Save
7. GitHub provides a live URL for the site

### Option 2: Netlify

1. Go to https://netlify.com
2. Drag and drop the project folder into Netlify
3. Netlify deploys it automatically and gives you a live URL

### Option 3: Vercel

1. Import the GitHub repository into Vercel
2. Keep the default static site settings
3. Deploy with no build step required

## Best Practices

- Keep file names simple and lowercase when possible
- Use JPG/PNG for images and MP4 for video
- Prefer descriptive filenames for easy maintenance
- Keep all media under the `assets/` folders for consistency
- Use relative paths (`assets/...`) instead of absolute file paths when possible
- Test the site locally after any media or layout change

## Notes

- This is a lightweight static project, not a framework project
- There is no dependency installation required
- The project is intentionally easy to maintain manually
- The design is custom and ideal for a personal / celebration / cinematic webpage

## License

This project is intended for personal and custom use. If you plan to publish or share it publicly, make sure you have permission for all images and videos included in the project.

## Maintainer / Project Identity

Project name: `AYUSHUU ORIGINALS`

This project is best treated as a personal media showcase or celebration page, with all content stored locally for easy update and deployment.

## Quick Start Summary

```bash
cd "C:\Users\juned\OneDrive\Documents\GitHub\Netfflix"
python -m http.server 8000
```

Open in browser:

```text
http://localhost:8000
```

If you want to publish it:

- use GitHub Pages for free hosting
- or use Netlify for the easiest drag-and-drop deployment

## Final Note

This README can be updated again as the project evolves. If you later add more sections, animations, or a dedicated gallery data system, you can expand this documentation with new setup, content strategy, and deployment notes.
