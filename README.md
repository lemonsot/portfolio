# Abhinav Kumar | Digital Portfolio

> A premium, cinematic museum-style digital gallery showcasing projects, technical milestones, and architectural notes.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer-Black?style=for-the-badge&logo=framer&logoColor=blue)

## ✨ Overview

This repository houses the source code for my interactive portfolio. Designed with an emphasis on **fluid typography**, **magnetic interactions**, and **cinematic motion graphics**, the interface operates effectively as a digital exhibition rather than a standard webpage.

## 🚀 Key Features

- **Cinematic Preloader:** A synchronized loading gateway simulating a digital exhibition entrance.
- **Magnetic Components:** Interactive cursor-pull mechanics on core anchor tags and layout buttons using Framer Motion springs.
- **Dynamic Exhibition Modal:** Apple-inspired `layoutId` component morphing that geometrically flies grid cards directly into the full-screen view.
- **Cipher Text Scrambling:** Bespoke text reveal logic that iteratively decrypts randomized cipher arrays as users scroll into new viewport locations.
- **Ambient Color Ecosystem:** Fixed-position 3-point pastel radial overlays that dynamically contrast with responsive frosted-glass museum cards.
- **Web3Forms Backend:** Fully integrated, serverless Digital Guestbook that forwards modal entries directly to an encrypted inbox.

## 🛠 Required Stack

- [Node.js](https://nodejs.org/) (v16+)
- npm or yarn

## 💻 Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AbhinavKumar2124/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API Keys (Optional):**
   - Open `src/constants.ts`
   - Paste your free access key from [web3forms.com](https://web3forms.com) into the `web3FormsKey` field to enable the Digital Guestbook relay.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for Production:**
   ```bash
   npm run build
   ```
   *The optimized static assets will be output to the `/dist` directory locally. If uploading to Vercel/Netlify, they will automatically run this command remotely.*

## 📄 License & Credits

Design and architecture compiled specifically for the Abhinav Kumar development portfolio. 
Powered by React, Vite, Tailwind, and extensive framer-motion orchestration.
