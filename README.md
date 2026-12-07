# Akshit Kachariya — Personal Portfolio

A modern, responsive personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **GSAP**, and **Lenis** smooth scrolling.

**Live Demo:** [akshitkachariya.vercel.app](https://akshitkachariya.vercel.app/)

---

## Features

- **Editorial Craft Aesthetic:** Warm cream-and-espresso palette with subtle paper grain, ambient particle canvas, and custom typography (`Lora`, `Manrope`, `DM Sans`, `IBM Plex Mono`).
- **Smooth Motion & Scroll Choreography:** Powered by **Lenis** smooth scrolling synced with **GSAP & ScrollTrigger** reveals, kinetic marquee strips, 3D card tilt, and magnetic button interactions.
- **Filterable Skills Grid:** Interactive category tabs (`All Tech`, `Frontend`, `Backend`, `Database`, `Tools & Design`) with smooth pop-in transitions.
- **Project Showcase & Detail Modal:** Interactive project cards with tabbed case studies (*Overview*, *Challenge & Solution*, *Highlights*) and direct GitHub links.
- **Direct Contact Form:** Submits messages directly to email via **Google Apps Script** with instant feedback, plus one-click email copy and direct compose links.
- **Responsive Navigation:** Floating vertical icon dock on desktop and bottom navigation bar on mobile/tablet with scroll progress tracking.

---

## Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind CSS 4
- **Animations & Scroll:** GSAP (ScrollTrigger), Lenis
- **Icons:** Lucide React
- **Contact Delivery:** Google Apps Script Web App

---

## Project Structure

```text
Portfolio-AkshitKachariya/
├── public/                 # Static assets, favicons, project cover images
├── src/
│   ├── components/         # Navbar, Preloader, Marquee, ParticleCanvas, Footer, UI helpers
│   ├── hooks/              # Custom GSAP lifecycle hook (useGsap)
│   ├── lib/                # GSAP config, contact helpers, shared UI class presets
│   ├── sections/           # Hero, About, Skills, Experience, Projects, Education, Contact
│   ├── App.jsx             # Root layout, Lenis + ScrollTrigger sync, scrollspy
│   └── main.jsx            # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## Connect

- **GitHub:** [github.com/AkshitKachariya](https://github.com/AkshitKachariya)
- **LinkedIn:** [linkedin.com/in/akshit-kachariya](https://in.linkedin.com/in/akshit-kachariya-a2a9aa325)
- **Email:** [akshitkachariya1508@gmail.com](mailto:akshitkachariya1508@gmail.com)
