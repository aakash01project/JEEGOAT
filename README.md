# JEEGOAT Chemistry Website

A responsive, fast, zero-build-dependency edtech website for **JEEGOAT Chemistry** (1-on-1 tuition with IITians for JEE Mains + Advanced, NEET, and MHT-CET), featuring **Ravi Kumar** (IIT Mandi graduate, Ex-Faculty RESILLIENCE, 6 years of teaching experience).

## Project Structure

- `index.html` — Full landing page (Hero, Programs, Meet Ravi Sir, Why JEEGOAT, Milestones Banner, YouTube Lectures & Shorts, Instagram Reels, Video & Written Testimonials, FAQs, Book Free Demo Form, Footer)
- `css/styles.css` — Responsive design system matching the JEEGOAT logo palette (`#0469bc` Royal Blue, `#d3ab31` Crown Gold, `#0b1f44` Deep Navy)
- `js/data.js` — **Single-source config file** (edit ONLY this file to update phone/WhatsApp, email, YouTube videos, Shorts, Instagram Reels, and testimonials)
- `js/app.js` — Interactive UI (YouTube lightbox player, category filters, Shorts carousel, Testimonials slider, FAQ accordion, animated counters, demo booking modal)
- `assets/jeegoat-logo-trimmed.png` — Trimmed transparent JEEGOAT Chemistry logo
- `assets/jeegoat-logo.png` — Original uploaded logo
- `assets/ravi-kumar.jpg` — Uploaded portrait of Ravi Kumar

## How to Customize

Open **`js/data.js`** in any editor and update:
1. **`brand.whatsappNumber`** — Your WhatsApp number with country code (e.g. `919876543210`) so form submissions open WhatsApp directly with pre-filled details!
2. **`brand.phoneDisplay` / `brand.email` / `brand.location`** — Your JEEGOAT contact details shown in the footer.
3. **`youtubeVideos` / `youtubeShorts`** — Add or replace any YouTube video ID (`youtube.com/watch?v=VIDEO_ID`).
4. **`instagramReels`** — Add or replace any Instagram Reel shortcode (`instagram.com/reel/SHORTCODE/`).
5. **`videoTestimonials` / `writtenTestimonials`** — Add new student reviews and Chemistry-specific testimonials anytime.

## Local Preview

Double-click `index.html` or serve locally with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
