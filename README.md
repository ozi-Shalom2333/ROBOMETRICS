# RoboMetrics Academy — Web Platform

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3.6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Oxlint](https://img.shields.io/badge/Linter-Oxlint-orange)](https://oxc.rs/)
[![Status](https://img.shields.io/badge/Status-Active%20Development-success)]()

Comprehensive technical and operational documentation for the **RoboMetrics Academy** website and platform. This document serves as the single source of truth for software engineers, DevOps personnel, and AI coding agents working on or extending this repository.

---

## Table of Contents

1. [Executive Summary & Purpose](#executive-summary--purpose)
2. [Project Architecture & Current State](#project-architecture--current-state)
3. [Technology Stack & Dependencies](#technology-stack--dependencies)
4. [Directory & File Structure](#directory--file-structure)
5. [Page Specifications & User Journeys](#page-specifications--user-journeys)
6. [Design System & Branding](#design-system--branding)
7. [Integrations & External Services](#integrations--external-services)
8. [Configuration & Environment](#configuration--environment)
9. [Development, Build & Deployment Guide](#development-build--deployment-guide)
10. [Technical Considerations & Migration Roadmap](#technical-considerations--migration-roadmap)
11. [Contact & Community](#contact--community)

---

## Executive Summary & Purpose

**RoboMetrics Academy** is an educational technology organization based in **Lagos, Nigeria**, dedicated to equipping students, young innovators, and educators with practical skills in **Robotics**, **Software Development**, and **STEM problem-solving**.

### Core Mission & Achievements
- **Empowering Next-Gen Innovators:** Bridging theoretical STEM education and real-world implementation through hands-on robotics workshops, programming bootcamps, and creative project development.
- **District-Wide Educational Reach:** Trained students and teachers across **Lagos State Education District V**, reaching over **30 schools** and impacting more than **1,000+ students and educators**.
- **Hardware & Learning Kit Supply:** Curating and distributing educational robotics equipment (e.g., Makeblock mBot series, LEGO SPIKE Prime, LEGO Mindstorms EV3, Arduino starter kits) alongside coding workstations.

---

## Project Architecture & Current State

The repository currently exists in a **two-tier architecture**, representing the transition from an established static multi-page website to a modern, component-driven Single Page Application (SPA):

```
+-------------------------------------------------------------------------+
|                          ROBOMETRICS REPOSITORY                         |
+-------------------------------------------------------------------------+
       |                                                 |
       v                                                 v
+-----------------------------+           +-----------------------------+
|    LEGACY MULTI-PAGE SITE   |           |    MODERN REACT 19 SPA      |
|    Directory: /legacy       |           |    Directory: /src          |
+-----------------------------+           +-----------------------------+
| • 8 Semantic HTML5 Pages    |           | • Vite 8.3 + React 19.3     |
| • Bootstrap 5.3 + Custom CSS|           | • TypeScript 7.0 (Bundler)  |
| • FormSubmit API handling   |           | • React Router DOM v7       |
| • Live production-ready     |           | • Framer Motion v14         |
|   reference design          |           | • React Hook Form + Zod     |
+-----------------------------+           +-----------------------------+
```

1. **The Legacy Static Implementation (`/legacy`)**:
   - A fully functional, responsive, multi-page website utilizing HTML5, custom CSS variables, Bootstrap 5.3, Bootstrap Icons, and FormSubmit email handling.
   - Contains all complete domain copy, program details, team rosters, leadership credentials, product listings, event layouts, and gallery imagery.

2. **The Modern SPA Scaffold (`/src`, `package.json`, Vite 8, React 19)**:
   - Built on Vite 8 with `@vitejs/plugin-react` (OXC-based compiler) and TypeScript 7.0.
   - Pre-installed with modern libraries (`react-router-dom`, `framer-motion`, `react-hook-form`, `zod`) designed to migrate the multi-page legacy site into a single, high-performance, modular React web application.

---

## Technology Stack & Dependencies

### Core Modern Framework & Build Tooling
| Tool / Library | Version | Category | Purpose |
| :--- | :--- | :--- | :--- |
| **Node.js** | `>=18.0.0` | Runtime | JavaScript runtime environment |
| **Vite** | `^8.3.6` | Bundler / Dev Server | Ultra-fast local dev server with HMR and Rollup-based production builds |
| **React** | `^19.3.1` | Core Framework | Declarative component UI library (React 19 architecture) |
| **React DOM** | `^19.3.1` | DOM Renderer | React package for web DOM rendering |
| **TypeScript** | `~7.0.2` | Language | Static typing with ES2023 target and DOM libraries |
| **@vitejs/plugin-react** | `^6.1.2` | Build Plugin | Official Vite React plugin utilizing the high-speed Oxc engine |
| **Oxlint** | `^1.90.0` | Linter | Rust-powered high-speed linter enforcing React and TypeScript rules |

### Modern Runtime Dependencies
| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react-router-dom` | `^7.18.5` | Declarative client-side routing, nested routes, and navigation control |
| `framer-motion` | `^14.10.1` | Production-grade animations, page transitions, and interactive gesture controls |
| `react-hook-form` | `^7.91.0` | High-performance, unopinionated form state management |
| `zod` | `^4.6.7` | TypeScript-first schema declaration and validation with static type inference |

### Legacy Framework & UI Libraries (Located in `/legacy`)
- **Bootstrap 5.3.x (`bootstrap.css`, `bootstrap.js`)**: Grid layout, responsive navbar, modals, and carousel slider.
- **Bootstrap Icons (`v1.11.3`)**: CDN vector iconography (`bi-robot`, `bi-code-slash`, `bi-geo-alt`, `bi-envelope`, `bi-telephone`, etc.).

---

## Directory & File Structure

```text
ROBOMETRICS/
├── .oxlintrc.json          # Oxlint configuration (React hooks & export rules)
├── .gitignore              # Git ignore patterns (node_modules, dist, logs, etc.)
├── index.html              # Modern SPA HTML entrypoint containing <div id="root">
├── package.json            # NPM project metadata, scripts, and dependencies
├── package-lock.json       # Exact locked dependency graph
├── tsconfig.json           # Root TypeScript project references configuration
├── tsconfig.app.json       # Application TypeScript configuration (target: ES2023)
├── tsconfig.node.json      # Node/Vite build TypeScript configuration
├── vite.config.ts          # Vite configuration with React plugin
├── README.md               # Project documentation (this file)
│
├── legacy/                 # Production-complete legacy multi-page static website
│   ├── index.html          # Homepage with Hero Slider, Intro, Pillars, Awards, Projects, Gallery
│   ├── about.html          # Mission, Vision, Team Leader, and Core Team directory
│   ├── programs.html       # Robotics and Software Development curriculum tracks
│   ├── store.html          # Robotics hardware catalog (mBot, SPIKE, EV3, Arduino, Laptops)
│   ├── events.html         # Upcoming workshops, academy events, and past memories
│   ├── gallery.html        # Comprehensive photo gallery of student sessions & projects
│   ├── careers.html        # STEM pathways & robotics/coding career guidance
│   ├── contact.html        # Contact details & FormSubmit email enquiry form
│   ├── bootstrap.css       # Bootstrap 5 compiled CSS stylesheet
│   └── bootstrap.js        # Bootstrap 5 JavaScript bundle
│
├── images/                 # Master high-resolution image assets
│   ├── logo.jpg            # RoboMetrics Academy brand emblem
│   ├── flex.jpg            # Workshop and classroom training sessions
│   ├── RoboMetrics Academy Robotics Workshop.png # Banner promotional asset
│   └── teach1 (1-16).jpg   # Photo series documenting hands-on training sessions
│
├── public/                 # Static files directly served by Vite at the web root
│   ├── favicon.svg         # Platform browser favicon
│   ├── icons.svg           # Scalable vector sprite sheet (Discord, GitHub, X, Bluesky)
│   └── images/             # Publicly exposed copies of the master image catalog
│
└── src/                    # Modern React 19 / TypeScript SPA source tree
    ├── App.css             # Component-scoped styling
    ├── App.tsx             # Root React component
    ├── index.css           # Global typography, color schemes, and theme variables
    ├── main.tsx            # React application bootstrap and DOM rendering
    └── assets/             # Bundled component static assets (Vite and React SVGs, hero graphic)
```

---

## Page Specifications & User Journeys

The RoboMetrics web platform encompasses 8 core functional areas:

```
[ Homepage (index.html) ]
   ├──> [ About Us (about.html) ]        --> Mission, Vision, Leadership & Team
   ├──> [ Programs (programs.html) ]     --> Robotics & Software Tracks
   ├──> [ Hardware Store (store.html) ]  --> Equipment Catalog & Enquiries
   ├──> [ Events (events.html) ]         --> Workshops, Competitions & Meetups
   ├──> [ Gallery (gallery.html) ]       --> Visual Archives & Project Showcase
   ├──> [ Careers (careers.html) ]       --> Technology Learning & Career Paths
   └──> [ Contact (contact.html) ]       --> FormSubmit Contact Form & Geo Info
```

### 1. Homepage (`legacy/index.html`)
- **Hero Slider:** An automated carousel (5-second intervals) with 3 rotating slides:
  - *Slide 1:* "Empowering Next-Gen Innovators Through Robotics and Coding" -> CTA to `programs.html`.
  - *Slide 2:* "Turning Creative Ideas Into Real-World Projects" -> CTA to `projects.html`.
  - *Slide 3:* "Preparing Young Minds For A Technology-Driven Future" -> CTA to `about.html`.
- **Introduction:** Overview of practical learning ethos paired with classroom imagery (`images/flex.jpg`).
- **Core Solutions:** 2 primary cards (Robotics and Software Development) with summaries and direct links.
- **Value Pillars ("Why RoboMetrics"):** Three structural principles:
  - *Creative Thinking* (`bi-lightbulb`)
  - *Practical Learning* (`bi-tools`)
  - *Teamwork & Collaboration* (`bi-people`)
- **Awards & Recognition:** Verified milestone highlight celebrating training programs delivered across **over 30 schools in Lagos State Education District V**.
- **Featured Projects Showcase:** Interactive cards for Robotics, Student Innovations, and Digital Software projects.
- **Community Gallery Preview:** 3-item image snapshot linking to the full gallery.
- **Global CTA & Footer:** Direct call to action linking to `contact.html`.

### 2. About Us (`legacy/about.html`)
- **Foundational Pillars:**
  - *Mission:* Inspire and empower young minds through practical robotics and software education, equipping learners to turn concepts into physical and digital prototypes.
  - *Vision:* Become Africa's premier learning community where youth master technology and build impactful solutions.
- **Leadership Profile:**
  - **Ogunbanwo Gideon Adeola:** Team Leader of RoboMetrics Academy. Has personally trained over 1,000+ students and teachers across Lagos State schools. Includes direct links to professional social profiles (LinkedIn, Instagram, X/Twitter).
- **Core Team Directory:**
  - **Michael David:** Chief Technology Officer & Software Developer (Portfolio, TikTok, WhatsApp, LinkedIn, Instagram, X).
  - **Nwosu Favour:** Robotics Enthusiast (TikTok, WhatsApp).
  - **Olanrewaju Muktar:** Technology Officer & Software Developer (WhatsApp).
  - **Rufai Abdulbasit:** Chief Robotics Enthusiast (TikTok, WhatsApp).

### 3. Programs & Curriculum (`legacy/programs.html`)
- **Robotics Track:**
  - Introduction to electronics, sensors, microcontrollers, and actuators.
  - Hands-on mechanical construction and block/C++ programming.
  - Creative problem-solving and competitive robotics teamwork.
- **Software Development Track:**
  - Introduction to modern programming principles.
  - Web development fundamentals (HTML, CSS, JavaScript/TypeScript).
  - Practical application development and software prototyping.

### 4. Hardware Store & Equipment Catalog (`legacy/store.html`)
Showcases certified hardware kits used in training and sold to partner schools and students:
1. **Makeblock mBot 1:** Entry-level programmable rover for novice builders.
2. **Makeblock mBot 2:** Advanced IoT-enabled robot with onboard sensors and cyber-physical capabilities.
3. **LEGO Education SPIKE Prime:** STEAM robotics system featuring intuitive Scratch/Python programming.
4. **ZMROBO Construction Kits:** Modular structural mechanical sets for competition-grade building.
5. **LEGO Mindstorms EV3:** Legacy modular programmable robotics workstation.
6. **Arduino Starter Kits:** Microcontroller breadboard packages with sensors, relays, and components.
7. **Workstation Laptops:** Pre-configured computers tailored for coding and robotics simulation.
- **Action Flow:** Each product features an **"Enquire Now"** trigger that routes prospective buyers to `contact.html` with product-specific context.

### 5. Events & Workshops (`legacy/events.html`)
- Details upcoming student bootcamps, school inter-house competitions, hackathons, and educator seminars.
- Includes historical activity photo logs and scheduled seasonal programs.

### 6. Gallery & Media Archive (`legacy/gallery.html`)
- Visual compilation of students constructing autonomous robots, debugging code, and demonstrating capstone projects during training sessions.

### 7. Careers & Pathways (`legacy/careers.html`)
- Structured guide for young students outlining future educational and career avenues:
  - Robotics Engineer, Automation Specialist, Embedded Systems Developer.
  - Full-Stack Web Developer, Mobile Application Engineer, Software Architect.
- 3-step learning model: *Discover Interest* -> *Develop Skills* -> *Create Projects*.

### 8. Contact & Inquiries (`legacy/contact.html`)
- Direct contact details, working hours, and physical location in Lagos, Nigeria.
- Interactive contact form with automated serverless dispatch via FormSubmit.

---

## Design System & Branding

The RoboMetrics visual language is constructed around high-contrast, technology-focused color tokens defined as CSS Custom Properties in both the legacy styles and modern CSS:

```css
:root {
  /* Brand Primary Colors */
  --navy:   #1E3A8A; /* Dominant brand hue: headings, badges, footer */
  --orange: #FF6A00; /* Accent brand hue: active links, buttons, dividers */
  
  /* Neutral Palette */
  --dark:   #101828; /* Deep text and dark backgrounds */
  --white:  #FFFFFF; /* Canvas white */
  --light:  #F4F6FA; /* Light card backgrounds and alt-row sections */
  --text:   #303846; /* High-readability body copy */
}
```

### Typography & UI Patterns
- **Font Stack:** Modern sans-serif stack (`system-ui`, `'Segoe UI'`, `Roboto`, `Arial`, sans-serif).
- **Navigation:** Fixed/sticky clean white navigation bar with an active orange indicator dot (`::after` pseudo-element).
- **Visual Dividers:** Distinctive orange underlines (`.orange-line` or `.section-line`, `4px` height with rounded radii).
- **Cards & Hover States:** Elevated shadow transitions (`box-shadow: 0 8px 25px rgba(0,0,0,0.12)`), smooth translateY transforms, and rounded border radii (`4px` to `16px`).

---

## Integrations & External Services

### FormSubmit Contact Relay
The contact form in `legacy/contact.html` is integrated with [FormSubmit](https://formsubmit.co/):
- **Form Action:** `https://formsubmit.co/robometricsedu@gmail.com`
- **Method:** `POST`
- **Configuration Fields (Hidden Inputs):**
  - `_subject`: `"New RoboMetrics Academy Enquiry"`
  - `_cc`: `"gideonogunbanwo@gmail.com,davidsonmike660@gmail.com"` (Dispatches instant notification copies to leadership)
  - `_template`: `"table"` (Formats submitted data into a clean tabular email layout)
  - `_captcha`: `"true"` (Spam mitigation challenge)

### CDN Media & Assets
Product catalog imagery and icons are hosted via verified external distribution networks:
- **Icons:** Bootstrap Icons CDN (`https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css`)
- **Product Images:** Official vendor CDNs (RobotShop, Makeblock CDN, Mercadro, Arduino CC, Rawpixel)

---

## Configuration & Environment

### TypeScript Configuration (`tsconfig.app.json` & `tsconfig.json`)
The project utilizes TypeScript 7 with ES2023 language features:
- `target`: `es2023`
- `moduleResolution`: `bundler`
- `jsx`: `react-jsx`
- `strict`: Enabled with `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, and `noFallthroughCasesInSwitch`
- `tsBuildInfoFile`: Stored cleanly in `./node_modules/.tmp/` for incremental type checking

### Linter Configuration (`.oxlintrc.json`)
Configured to validate React 19 rules of hooks and fast-refresh export conventions:
```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

### Environment Variables (.env)
When developing React-based integrations (e.g., custom API endpoints, dynamic contact handling), use Vite's standard environment convention (`VITE_` prefix):

```env
# Example .env configuration (create at repository root when needed)
VITE_ACADEMY_EMAIL=robometricsedu@gmail.com
VITE_ACADEMY_PHONE=+2347039833201
VITE_FORMSUBMIT_ENDPOINT=https://formsubmit.co/robometricsedu@gmail.com
```

---

## Development, Build & Deployment Guide

### Prerequisites
- **Node.js:** Version `18.0.0` or higher (`node -v`)
- **Package Manager:** `npm` (version 9 or higher) or compatible modern package manager

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone <repository-url>
cd ROBOMETRICS
npm install
```

### 2. Available NPM Scripts
The following commands are defined in `package.json`:

```bash
# Start local Vite development server with Hot Module Replacement (HMR)
npm run dev

# Run TypeScript compilation check followed by production Vite bundling
npm run build

# Run Oxlint across the project to detect TypeScript and React issues
npm run lint

# Locally preview the built production bundle located in /dist
npm run preview
```

### 3. Serving the Legacy Site Locally
To inspect or serve the multi-page static website located in `/legacy`:
- **Using Node:** `npx serve legacy`
- **Using Python 3:** `python -m http.server 8000 --directory legacy`
- **Using VS Code:** Right-click `legacy/index.html` and choose **"Open with Live Server"**.

### 4. Build Output & Artifacts
Running `npm run build` generates optimized, minified production assets in `dist/`:
- Bundled JavaScript chunks (`dist/assets/index-*.js`)
- Extracted and optimized CSS (`dist/assets/index-*.css`)
- Production HTML entrypoint (`dist/index.html`)
- Pre-hashed font and vector files

### 5. Deployment Procedures
- **Netlify / Vercel / Cloudflare Pages:**
  - **Build Command:** `npm run build`
  - **Publish Directory:** `dist`
  - **Node Version:** `>= 18.x`
- **Static Host for Legacy Site (e.g. GitHub Pages / cPanel / Shared Hosting):**
  - Point your root or document root directly to `/legacy` or move the files of `/legacy` to the root directory of your static host.

---

## Technical Considerations & Migration Roadmap

### Architecture Modernization Roadmap
The repository is primed for a unified React 19 architecture using the installed dependencies:

```
Step 1: Router Setup
├── Configure createBrowserRouter in src/router.tsx
└── Map routes: '/', '/about', '/programs', '/store', '/events', '/gallery', '/careers', '/contact'

Step 2: Component Architecture
├── Layout: Navbar, Footer, MobileDrawer
├── UI Components: Button, Card, HeroCarousel, Badge, SectionHeader
└── Forms: ContactForm (react-hook-form + zod validation)

Step 3: State & Content Management
├── Move hardcoded JSON data into src/data/ (programs.json, products.json, team.json)
└── Animate route changes and view elements using framer-motion
```

### Key Technical Notes
1. **TypeScript 7 Compiler Compatibility:** TypeScript 7 removed obsolete flags like `baseUrl`. All path resolutions are handled via bundler resolution. If incremental build info errors ever occur, clear the `node_modules/.tmp/` cache.
2. **Form Handling Validation:** In the modernized React app, contact requests should be validated on the client with `zod` before submitting payload data to FormSubmit or an internal backend.
3. **Asset References:** All static assets referenced at runtime should be placed in `public/images/` so Vite serves them identically in both development and production builds without path alteration.

---

## Contact & Community

- **Organization:** RoboMetrics Academy
- **Headquarters:** Lagos State, Nigeria
- **Primary Email:** [robometricsedu@gmail.com](mailto:robometricsedu@gmail.com)
- **Phone / WhatsApp:** [+234 703 983 3201](tel:+2347039833201)
- **Official Team Leadership:** Ogunbanwo Gideon Adeola (Team Leader)
- **Technical Inquiries:** Michael David (CTO & Software Developer)

---
*Maintained by the RoboMetrics Academy Development Team. Updated November 2026.*
