# Sadiar Rahman Shovon, Personal Portfolio

React + Vite single-page portfolio. Dark premium hero (Trevor Doyle Nelson reference style), navy and muted gold palette, dark and light sections.

## Run locally
npm install
npm run dev

## Add assets
- Professional portrait: public/images/portrait.jpg
- Original CV PDF: public/documents/original-cv.pdf (the CV viewer and download buttons pick it up automatically)
- Gallery photos: add under public/images and wire them in src/App.jsx gallery section

## Edit content
Most text lives in one file: src/data/content.js
The Digital CV biography can also be edited in the browser with the Edit Digital CV button (saved in the browser) and exported with Export Digital CV as PDF.

## Deploy free on Vercel via GitHub
1. Create a new GitHub repository, for example shovon-portfolio, under Rakibadsexpert.
2. Push this project to the repository main branch.
3. In Vercel (rakib-f68b, Hobby plan), New Project, Import the GitHub repository.
4. Framework preset: Vite. Build command: npm run build. Output: dist.
5. Deploy. The site will be live at the free vercel.app subdomain. No domain or hosting purchase is needed.
