# Resume Studio

A sleek, single-page resume builder with a **live preview** and **PDF export**. Fill in your details on the left, watch the polished preview update on the right, then download it as an A4 PDF.

![Resume Studio](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

## ✨ Features

- **Live preview** — resume updates as you type.
- **10 sections** — Personal, Summary, Experience, Education, Projects, Skills, Certifications, Achievements, Languages, and References.
- **5 hand-tuned themes** — Modern, Classic, Minimal, Bold, Elegant — with customizable accent color.
- **A4 PDF export** — one-click download, paginated correctly.
- **Scroll-spy nav rail** — always know which section you're on.
- **Auto-fit zoom** — preview scales to fit the panel, with manual zoom controls.
- **Keyboard & scroll-friendly** — smooth-scroll jump from nav to any section.

## 🛠 Tech Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** for dev & build
- **Tailwind CSS 3** for styling
- **Framer Motion** for micro-interactions
- **Lucide React** for icons
- **html2pdf.js** (html2canvas + jsPDF) for PDF export

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run the dev server (http://localhost:5173)
npm run dev

# Type-check & build for production
npm run build

# Lint
npm run lint

# Preview the production build
npm run preview
```

## 📁 Project Structure

```
src/
├── App.tsx               # Layout: TopBar + NavRail + FormPanel + PreviewPanel
├── main.tsx              # Entry point + ResumeProvider
├── store.tsx             # Resume state (reducer) + scroll-spy hook
├── data.ts               # Theme & section metadata, default resume seed
├── types.ts              # ResumeData shape (Personal, Experience, etc.)
├── utils/pdf.ts          # PDF export logic
└── components/
    ├── TopBar.tsx        # Logo, theme switcher, Download PDF, save indicator
    ├── NavRail.tsx       # Left-side section nav with active scroll-spy
    ├── FormPanel.tsx     # Scrollable form on the left
    ├── PreviewPanel.tsx  # Live preview with zoom/fit controls
    ├── form/             # Per-section form components
    └── preview/
        ├── Resume.tsx    # Theme switcher (routes data → theme component)
        ├── themes.tsx    # Modern / Classic / Minimal / Bold / Elegant
        └── ThemeShared.tsx
```

## 🎨 Themes

| Theme   | Vibe                              | Layout                        |
| ------- | --------------------------------- | ----------------------------- |
| Modern  | Indigo gradient, two-column       | Sidebar + main                |
| Classic | Serif, navy, centered header      | Single column                 |
| Minimal | Whitespace, monochrome            | Single column, lowercase      |
| Bold    | Gradient pop, confident           | Gradient banner + two-column  |
| Elegant | Gold serif, cream — _default_      | Two-column with ornaments     |

Switch themes from the **theme picker** in the top-right corner.

## 📄 PDF Export

The `Download PDF` button uses `html2pdf.js` to render the on-screen preview to an A4-sized PDF:

- Frozen at the natural 794px paper width (A4 @ 96 dpi) for crisp output.
- `scale: 2` for high-DPI rendering.
- White background, zero margin, html2canvas → jsPDF pipeline.

## 🧠 State Model

All resume data lives in a single `useReducer` store (`src/store.tsx`), wrapped by a `ResumeProvider` context. The reducer supports granular actions per section (`addExperience`, `updateProject`, `setSkills`, …) and exposes `useScrollSpy` for the nav rail.

## 📜 Scripts

| Command            | Description                     |
| ------------------ | ------------------------------- |
| `npm run dev`      | Start Vite dev server with HMR  |
| `npm run build`    | Type-check (`tsc -b`) + build   |
| `npm run preview`  | Serve the production build      |
| `npm run lint`     | Run Oxlint                      |

## 📄 License

MIT — go build something nice.
