# PromptFixer

Turn messy prompts into powerful AI prompts. Paste a rough prompt and get a clearer, stronger version — plus explanations and three alternative styles to choose from.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)

## Features

- **Prompt improvement** — rewrites your rough prompt into a clear, effective version
- **Explanation** — shows exactly what was improved and why
- **3 alternative versions** — concise, detailed, and professional styles
- **Copy to clipboard** — one-click copy for any version
- **Example prompt** — try it instantly without typing
- **Works without an API key** — mock responses for demos and development
- **Responsive design** — looks great on desktop and mobile

## Tech Stack

- [Next.js](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- [OpenAI API](https://platform.openai.com/) — GPT-4o-mini for prompt improvement

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm (comes with Node.js)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/prompt-fixer.git
cd prompt-fixer
```

2. Install dependencies:

```bash
npm install
```

3. Copy the environment file:

```bash
cp .env.example .env.local
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding an OpenAI API Key

The app works without an API key (it returns realistic mock responses). To use real AI-powered improvements:

1. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Open your `.env.local` file
3. Add your key:

```
OPENAI_API_KEY=sk-your-key-here
```

4. Restart the dev server

The app uses `gpt-4o-mini` which is fast and affordable (typically < $0.01 per request).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          — root layout with fonts and metadata
│   ├── page.tsx            — main page (hero + editor)
│   ├── globals.css         — Tailwind config and custom tokens
│   └── api/improve/
│       └── route.ts        — POST endpoint for prompt improvement
├── components/
│   ├── Navbar.tsx          — top navigation bar
│   ├── Hero.tsx            — landing hero section
│   ├── PromptEditor.tsx    — main interactive editor
│   ├── ResultsPanel.tsx    — orchestrates result display
│   ├── ComparisonCard.tsx  — before/after comparison
│   ├── ImprovementExplanation.tsx — what was improved
│   ├── AlternateVersions.tsx — concise/detailed/professional tabs
│   ├── CopyButton.tsx      — reusable copy-to-clipboard
│   ├── LoadingState.tsx    — skeleton loading animation
│   ├── ErrorState.tsx      — error display with retry
│   └── Footer.tsx          — page footer
├── lib/
│   ├── openai.ts           — OpenAI client setup
│   ├── mock-response.ts    — fallback mock data
│   └── prompts.ts          — system prompt for the AI
└── types/
    └── index.ts            — TypeScript interfaces
```

## Deployment on Vercel

The easiest way to deploy is with [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add your `OPENAI_API_KEY` in the Environment Variables section
5. Click Deploy

That's it — your app will be live in under a minute.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Run ESLint |

## License

MIT
