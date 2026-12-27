# ELMARDI — Corporate Website (React + TypeScript)

Production corporate website built for **ELMARDI**, a customs brokerage, warehousing, and transportation services company with over 10 years of industry experience.

- **Production Website:** [elmardi.by](https://elmardi.by)
- **Vercel Deployment:** [elmardi-pc-react.vercel.app](https://elmardi-pc-react.vercel.app)

---

## Project Overview

This commercial web application was engineered as a single-page application (SPA) in React and TypeScript to present ELMARDI's logistics and customs services, highlight key business advantages, and capture client leads directly into the company's CRM. Originally deployed and iterated on Vercel (130+ deployments), the project is live in production on the company's official domain.

---

## Key Features

- **CRM Lead Capture (Bitrix Integration):** Integrated callback and consultation request forms (*«Заказать звонок» / «Консультация»*) connected to Bitrix for automated lead processing.
- **Interactive Media Hero:** Full-bleed video background section introducing the brand and primary consultation call-to-action.
- **Structured Service Catalog:** Dedicated coverage of core offerings:
  - Customs Representative (*Таможенный представитель*)
  - Customs Documentation (*Документации*)
  - Warehousing Services (*Складские услуги*)
  - Transportation Services (*Транспортные услуги*)
- **Value Proposition Architecture:** Clear breakdown of client benefits across Professionalism, Operational Efficiency, and Cost Savings.
- **SEO & Metadata Support:** Custom keyword management functionality to improve search engine discoverability.
- **Company Info & Direct Channels:** Responsive navigation menu, company overview, office address, phone, email, and Instagram links.

---

## Tech Stack

- **Core:** React, TypeScript, Vite
- **Code Quality:** ESLint
- **Integrations:** Bitrix Form (CRM)
- **Deployment:** Vercel (CI/CD & Preview), Production Custom Domain (`elmardi.by`)

---

## Repository Structure

```text
ELMARDI-PC-React/
├── public/              # Static assets and media files
├── src/                 # React components, styles, Bitrix form & SEO logic
├── index.html           # Application entry point
├── package.json         # Dependencies and npm scripts
├── tsconfig.json        # TypeScript base configuration
├── tsconfig.app.json    # App-specific TypeScript configuration
└── .eslintrc.cjs        # ESLint rules
