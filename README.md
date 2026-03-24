# TrackStack

Sponsor-optimized content generation for professional motorsport racing teams. Generate 7 days of social media content across all platforms, with every piece naturally featuring your sponsors.

## Features

- **7 Days of Content** - Instagram, TikTok, Facebook, LinkedIn, Twitter/X, Email, and Blog posts
- **Sponsor Integration** - Every piece naturally features sponsor mentions and tags
- **Platform-Specific** - Content formatted for each platform's unique requirements
- **One-Click Copy** - Copy any piece directly to clipboard
- **Professional Design** - Premium motorsport aesthetic built for racing teams

## Tech Stack

- React 19 + TypeScript
- Tailwind CSS 4
- Vite for build tooling
- Netlify Functions for backend
- OpenAI API (Gemini 2.5 Flash) for content generation

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- OpenAI API key with Gemini 2.5 Flash access

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/trackstack.git
cd trackstack
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. Start the development server:
```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Building for Production

```bash
pnpm build
```

This creates an optimized production build in the `dist/` directory.

## Deployment to Netlify

### Option 1: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Netlify will automatically detect the build configuration from `netlify.toml`
6. Set environment variables in Site Settings:
   - `OPENAI_API_KEY`: Your OpenAI API key

### Option 2: Deploy with Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

When prompted, set the publish directory to `dist`

## Environment Variables

### Required
- `OPENAI_API_KEY` - Your OpenAI API key for content generation

### Optional
- `OPENAI_API_BASE_URL` - Override the default OpenAI base URL

## Project Structure

```
trackstack/
├── src/
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   └── GeneratorPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── netlify.toml
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## How It Works

1. Input race details (team, drivers, series, event, sponsors)
2. AI generates 7 days of sponsor-optimized content
3. Copy and post to your social media channels

## License

MIT
