# Swapnil Take — Data Engineer Portfolio

A personal React portfolio showcasing data engineering skills, projects, and a public resume. Professional profile experience is calculated from the April 2024 start date at runtime, so the displayed duration stays current without manual edits.

## At a glance

- Live portfolio: https://swapnil-take-portofolio.vercel.app/
- Main app entry: `src/App.js`
- Primary pages/components:
  - Home: `src/routes/Home.js`
  - About: `src/routes/About.js`
  - Contact: `src/routes/Contact.js`
  - Projects: `src/routes/Project.js`
- Editable content lives under `src/components` and `public/resume.html`.

## Tech stack

- Languages: JavaScript, HTML, CSS
- Framework / runtime: React 18 with Create React App (react-scripts)
- Notable libraries:
  - react-router-dom (v6)
  - react-icons
  - @vercel/speed-insights

## Experience duration

The portfolio calculates professional experience from **1 April 2024** using the current date. The shared helper at `src/utils/experience.js` is used by the hero, About section, Experience section, and resume. Update the start date in that single helper only if the employment start date itself changes.

## Repository structure

```
README.md
package.json
package-lock.json
public/
  resume.html
src/
  App.js
  index.js
  index.css
  utils/
    experience.js
  routes/
  components/
```

## How to run locally

1. Clone the repo:
   ```bash
   git clone https://github.com/swapniltake1/my-portofolio.git
   cd my-portofolio
   ```

2. Install dependencies and run:
   ```bash
   npm install
   npm start
   ```

Open http://localhost:3000.

## Build

```bash
npm run build
```

Build output is generated in `build/`.

## Where to customize content

- Experience start date and duration logic: `src/utils/experience.js`
- Projects data: `src/components/WorkCardData.js`
- Skills: `src/components/Skills.js`
- Experience timeline: `src/components/Experience.js`
- Contact links & form: `src/components/Form.js`, `src/components/Footer.js`
- Resume: `public/resume.html`
- Navbar & routing: `src/components/Navbar.js`, `src/App.js`, `src/index.js`
