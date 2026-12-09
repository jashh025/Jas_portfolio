# Meera Jasmine — Portfolio

A responsive, animated developer portfolio built with **React 19, TypeScript, Vite 7, Framer Motion and Lucide icons**.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in `dist/`.

## Deploy with GitHub

1. Create a new GitHub repository.
2. Extract this ZIP and open the project folder in a terminal.
3. Run:

```bash
git init
git add .
git commit -m "Add developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

4. To publish it, import the repository into **Vercel** or **Netlify**. Use `npm run build` as the build command and `dist` as the output directory.

> GitHub stores your source code; it does not automatically host a Vite website unless you configure GitHub Pages or another hosting provider.

## Personalise your portfolio

Edit `src/data.ts` to update your name, contact details, social links, skills and project information.

- Replace the LinkedIn URL if needed.
- Add real project/demo URLs only when you are allowed to share them.
- Add a resume PDF at `public/resume.pdf` to enable the Resume button. Until then, the button opens an email prompt.
- The contact form opens the visitor's email app with a pre-filled message. No backend or API key is required.

## Project information

Project descriptions are based on the details supplied for this portfolio. Add screenshots, live links and any additional responsibilities only when you can verify and share them.
