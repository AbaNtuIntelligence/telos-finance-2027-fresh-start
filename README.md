# TELOS Finance & Consolidation

**A professional digital presence for TELOS Finance & Consolidation.**

A modern, responsive corporate website designed to present TELOS's financial services, communicate its business approach and provide accessible contact channels to prospective clients.

## Project Overview

TELOS Finance & Consolidation is a custom-developed Next.js website featuring a premium corporate design, responsive navigation, interactive service presentations and dedicated service information pages.

## Technology Stack

- **Framework:** Next.js 16.5.3
- **Language:** TypeScript
- **UI:** React
- **Styling:** CSS
- **Icons:** Lucide React
- **Package Manager:** npm
- **Version Control:** Git and GitHub
- **Deployment:** Render

## Website Features

- Premium corporate homepage.
- Responsive desktop and mobile navigation.
- Cinematic homepage hero presentation.
- Interactive 3D service flip cards.
- Dedicated financial service pages.
- About TELOS and company information.
- Our Approach page.
- Important Information page.
- Contact and WhatsApp integration.
- Responsive layouts for desktop, tablet and mobile.
- SEO metadata and page structure.

## Services

The website presents the following services:

1. Vehicle Finance
2. Home Finance
3. Business Funding
4. Debt Consolidation
5. Credit Record Queries
6. Home Loan Settlements

## Project Structure

```text
telos-finance-2027-fresh-start/
│
├── public/
│   └── Static assets and images
│
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── about/
│   │   ├── services/
│   │   ├── our-approach/
│   │   ├── important-information/
│   │   └── contact/
│   │
│   └── components/
│       └── service-flip-card.tsx
│
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

*Note: This represents the main project structure. Additional files and routes may be present.*

## Requirements

- Node.js 24.x recommended.
- npm 11.x recommended.
- Git.
- A GitHub account for repository management.

## Installation

Clone the repository:

```bash
git clone https://github.com/AbaNtuIntelligence/telos-finance-2027-fresh-start.git
```

Navigate into the project:

```bash
cd telos-finance-2027-fresh-start
```

Install dependencies:

```bash
npm install
```

## Local Development

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production Build

Compile and validate the production application:

```bash
npm run build
```

Start the production server locally:

```bash
npm run start
```

## Deployment

The project is maintained in GitHub and configured for deployment through Render.

### Deployment workflow

1. Validate the production build.
2. Review changes.
3. Commit changes to Git.
4. Push to the `main` branch.
5. Render detects the new commit and starts deployment.
6. Verify the deployment status in Render.
7. Test the live website.

### Git commands

```bash
git add .
git commit -m "Update TELOS website"
git push origin main
```

### Recommended Render configuration

| Setting | Value |
|---|---|
| Runtime | Node |
| Build command | `npm install && npm run build` |
| Start command | `npm run start` |
| Branch | `main` |
| Node version | 24.x |

Confirm the actual Render service settings before changing an existing deployment configuration.

## Quality Assurance

Before production deployment, verify:

- Homepage loads successfully.
- All navigation links work.
- Service flip cards animate correctly.
- Mobile navigation responds correctly.
- Individual service pages load.
- Contact and WhatsApp links work.
- No broken images or missing assets.
- No critical browser console errors.
- Production build completes successfully.

## Brand Identity

TELOS uses a premium corporate visual identity built around:

- Navy blue.
- Green.
- Orange.
- Clean typography.
- Professional financial-services presentation.

## Development & Ownership

**Developed by:** AbaNtu Intelligence  
**Website:** https://abantu-intelligence.co.za  
**Project:** TELOS Finance & Consolidation

AbaNtu Intelligence applies a community-first, technology-driven approach to digital development, business systems and intelligent solutions.

---

*TELOS Finance & Consolidation — Professional financial services, presented through modern digital experiences.*