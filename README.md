# Indrajith Bandara — Professional Portfolio v2

A highly polished, premium, cybersecurity- and networking-themed personal portfolio website. This version has been fully upgraded to a modern, robust **React + Vite + TypeScript + Tailwind CSS** application, featuring seamless automation, lightning-fast HMR in development, and professional production building.

**Live Website:** [https://indrajithbandara.github.io/indrajithbandara-portfolio-v2/](https://indrajithbandara.github.io/indrajithbandara-portfolio-v2/)

---

## 🎨 Design Concept
The portfolio's design is centered around a **terminal and network-security visual language** that reflects a cybersecurity and networking education career:
- **Terminal UI Window:** Displays zsh-style commands with dynamic role typing.
- **Ambient Node Networking Canvas:** Interactive canvas particle system representing node-to-node routing.
- **Glassmorphic Navigation:** Slick blur-effect header that scales on scroll.
- **Interactive Metrics & Skills:** Dynamic progression gauges and incrementing stats.

---

## ✨ Features
- **Modern React Architecture:** Rewritten from raw HTML into a modular, declarative single-page application.
- **TypeScript Integration:** Robust static type checking for canvas simulations, scroll states, and event hooks.
- **Automated Deployment:** Configured with GitHub Actions for hands-free compilation and deployment to GitHub Pages on every push.
- **Dynamic Terminals:** Typing effects simulating zsh terminal outputs (`whoami` and `cat role.txt`).
- **Interactive Canvas background:** Custom HTML5 canvas particle generator with responsiveness and `prefers-reduced-motion` safety.
- **Scroll Animations & Counters:** Staggered viewport reveals and counting animations.
- **SEO & Social Optimization:** Pre-packaged with canonical tags, meta tags, Open Graph covers, a custom sitemap, and robots.txt.
- **Production Asset Pipeline:** Handled by Vite with tree-shaking, code-splitting, and minification.

---

## 🛠 Technology Stack
- **Framework:** React 19 (Functional Components & Hooks)
- **Language:** TypeScript (Strict Mode)
- **Bundler & Dev Server:** Vite 6
- **Styling:** Tailwind CSS 4 & Custom CSS variables
- **Deployment & Hosting:** GitHub Pages & GitHub Actions

---

## 📁 Folder Structure
```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── public/                     # Static assets served at root
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css       # Core stylesheet and design tokens
│   │   ├── cv/                 # Resume assets
│   │   ├── icons/              # SVG favicons and launch icons
│   │   └── images/             # Profile pictures & Open Graph images
│   ├── 404.html                # SPA Fallback / Custom 404 Page
│   ├── LICENSE                 # License file
│   ├── robots.txt              # Search engine crawler instructions
│   └── sitemap.xml             # Search engine sitemap
├── src/
│   ├── App.tsx                 # Main Application Layout and scripts
│   ├── index.css               # Tailwinds entry stylesheet
│   └── main.tsx                # React mounting entry point
├── index.html                  # HTML entry point (Meta & Fonts)
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript compiler config
└── vite.config.ts              # Vite bundling configuration
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and `npm` installed.

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/indrajithbandara/indrajithbandara-portfolio-v2.git
cd indrajithbandara-portfolio-v2
npm install
```

### 2. Development
Launch the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port specified in console) to view it in your browser.

### 3. Production Build
Compile the application into optimized static assets:
```bash
npm run build
```
The compiled output will be generated in the `dist/` directory, ready to be hosted on any static hosting provider.

---

## 📦 Deployment & Automation
This repository includes a pre-configured **GitHub Actions workflow** (`deploy.yml`) that triggers on every push to the `main` branch. 

When you push code:
1. It checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Compiles the React + TypeScript bundle with `npm run build`.
5. Deploys the static contents of the `./dist` folder directly to **GitHub Pages** using official GitHub deployment APIs.

No manual deployment commands required!

---

## 📸 Screenshots
*(Add your beautiful screenshots here inside the repository once deployed!)*

---

## 📄 License
This project is licensed under the **MIT License**. See the [LICENSE](public/LICENSE) file for details.

---

## 👤 Author
**Indrajith Bandara**
- **Email:** [indrajithbandarasl@gmail.com](mailto:indrajithbandarasl@gmail.com)
- **LinkedIn:** [linkedin.com/in/indrajithbandara](https://www.linkedin.com/in/indrajithbandara)
- **GitHub:** [github.com/indrajithbandara](https://github.com/indrajithbandara)
