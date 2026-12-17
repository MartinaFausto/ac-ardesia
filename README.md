# AC Ardesia

A modern, responsive website developed for **Cuneo Angiolino & C.**, an Italian company specializing in the processing and production of natural Ligurian slate.

## Overview

This project is a complete company website designed to showcase the company's products, slate finishes, history and expertise.

The website was developed from scratch with a focus on **clean UI, responsive design, performance and maintainable frontend architecture**.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- i18next / react-i18next
- Vercel

## Key Features

- Responsive design for desktop, tablet and mobile
- Multilingual support with internationalization (i18n)
- Reusable and modular React components
- Product and finishing showcase
- Responsive navigation and mobile menu
- Optimized image handling
- Custom layouts and animations
- Contact section with interactive information

## Live Demo

The project is currently available as a preview deployment:

[View Live Demo](https://ac-ardesia.vercel.app/)

Once the production domain credentials are available, the website will be deployed to the company's official domain.

## Project Structure

The application is organized around reusable components and dedicated pages, keeping presentation, content and reusable UI elements separated.

## Google Search Console and SEO Files

The following files support search engine indexing and site verification:

- **`public/googled8fd457f3e28094d.html`**: Google Search Console verification file. It proves ownership of the site to Google. Keep it in place, because removing it can cause the verification to be lost.
- **`public/sitemap.xml`**: lists the site's pages (home, finishes, contacts, why) so Google can find and index them. It must be updated when pages are added or the domain changes.
- **`vercel.json`**: Vercel configuration in the project root. Its rewrite rule sends all routes to `index.html`, so direct links such as `/why` load correctly instead of returning a 404.

When the production domain `ac-ardesia.com` becomes active, update the URLs in `sitemap.xml` and verify the new domain in Search Console.