# Karan Garchar — Developer Portfolio

A production-ready personal developer portfolio for **Karan Garchar**, built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Motion**, **GSAP**, and **Lucide React**.

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (Black & Gold luxury theme)
- **Animations:** Motion (`motion/react`) + GSAP ScrollTrigger
- **Icons:** Lucide React
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Hosting:** Vercel (with GitHub automatic deployments)

---

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── projects/        # Optional project screenshots
│   └── ASSETS_GUIDE.txt     # Instructions for profile.jpg and resume.pdf
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable animation & UI primitives
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Resume.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Preloader.tsx
│   ├── data/
│   │   ├── profile.ts       # Personal info, socials, experience, education
│   │   ├── skills.ts        # Categorized technical skills
│   │   ├── projects.ts      # Reusable project entries
│   │   └── achievements.ts  # State-level & AIU cricket stats
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── usePrefersReducedMotion.ts
│   │   └── useResumeDownload.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vercel.json
```

---

## Complete Setup & Deployment Guide

### 1. Install Node.js and VS Code
1. Download and install **Node.js (LTS)** from https://nodejs.org/
2. Download and install **Visual Studio Code** from https://code.visualstudio.com/
3. Verify installation in a terminal:
   ```bash
   node -v
   npm -v
   ```

### 2. Install Project Dependencies
Open the project folder in VS Code, open the integrated terminal, and run:
```bash
npm install
```

### 3. Run the Project Locally
Start the Vite development server:
```bash
npm run dev
```
Open the local URL printed in the terminal (typically `http://localhost:5173`).

To verify TypeScript and the production bundle locally:
```bash
npm run build
```

### 4. Create a GitHub Repository
1. Sign in to https://github.com/ and click **New repository**.
2. Name it (e.g., `karan-garchar-portfolio`), keep it Public or Private, and do **not** initialize with a README if pushing an existing folder.

### 5. Push the Source Code to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 6. Connect GitHub to Vercel
1. Go to https://vercel.com/ and sign in with **Continue with GitHub**.
2. Click **Add New... → Project**.
3. Select your `karan-garchar-portfolio` repository and click **Import**.

### 7. Deploy the Website
1. Vercel automatically detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
2. If using EmailJS, expand **Environment Variables** and add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
3. Click **Deploy**. Your site will be live on a free `*.vercel.app` subdomain with automatic **HTTPS**, and you can attach a custom domain anytime under **Project Settings → Domains**.

### 8. Update the Live Website
Every `git push` to your `main` branch automatically triggers a new Vercel build and updates your live website within ~30–60 seconds:
```bash
git add .
git commit -m "Update portfolio content"
git push
```

### 9. Add Your Real Photograph
1. Save your portrait photo as `profile.jpg` inside `public/images/` (`public/images/profile.jpg`).
2. The Hero section automatically loads `/images/profile.jpg` and falls back to the KG monogram frame if the file is missing.

### 10. Replace Your Resume PDF
1. Export your resume as a PDF named `resume.pdf`.
2. Place it at `public/resume.pdf`.
3. All **Download Resume** buttons (Navbar, Hero, and Resume section) will immediately download `/resume.pdf` as `Karan_Garchar_Resume.pdf`.

### 11. Update Projects, Education & Contact Information
- **Personal Info, Socials & Education:** Edit `src/data/profile.ts` (update `socials`, `education[0].institution`, etc.).
- **Projects:** Edit `src/data/projects.ts` to add `githubUrl`, `liveUrl`, project screenshots in `public/images/projects/`, or new project objects.
- **Contact Form (EmailJS):**
  1. Create a free account at https://www.emailjs.com/
  2. Connect an email service, create a template using variables `from_name`, `from_email`, `subject`, `message`, and `to_name`.
  3. Copy `.env.example` to `.env` locally (and add the same keys in Vercel Project Settings → Environment Variables).
