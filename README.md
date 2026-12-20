# Veda Technology — Business & Services Website

A responsive, single-page website for Veda Technology built with HTML5, CSS3 and vanilla JavaScript. It uses a pink, teal and cream palette, reusable cards, a sticky responsive navigation bar, FAQ accordion, program detail dialogs, scroll-reveal effects and local SVG assets.

## Content accuracy

Company details used on this page are limited to publicly available information, checked on **20 December 2026**:

- [Official website](https://vedatechnology.in/)
- [Official internship application page](https://vedatechnology.in/apply.html)
- [Official LinkedIn company page](https://www.linkedin.com/company/veda-technology)
- [Official WhatsApp channel link published on the application page](https://www.whatsapp.com/channel/0029VbDRDvMK5cDMBuXzVc3v)

Public contact information shown:

- Email: `support@vedatechnology.in`
- Phone: `+91 9122052601`
- Location: Lakhisarai, Bihar, India

Cards marked **Publicly listed** or **Publicly referenced** summarise these sources. Cards marked **Sample content**, **Sample capability** or similar are illustrative and must be confirmed before being treated as current offerings. The site does not claim placements, approvals, certifications beyond publicly described completion certification, or partnerships that were not found in public sources.

## Project structure

```text
index.html
css/
  style.css
js/
  script.js
assets/
  images/
    hero-illustration.svg
  icons/
    logo.svg
    favicon.svg
    ...
README.md
```

## Features

- Sticky navigation with hamburger menu and overlay
- Smooth scrolling and active-section highlighting
- Hero with a locally stored technology illustration
- About, programs, services, internships, why-choose-us, FAQ, contact and footer sections
- Reusable program, service and feature cards
- Accessible FAQ accordion (`aria-expanded` / `aria-controls`)
- Program detail modal using the native `<dialog>` element
- Cards that pre-fill the contact subject
- Scroll reveal animations with reduced-motion support
- Back-to-top button
- Contact form validation with inline errors
- SEO basics: semantic HTML, descriptive title and meta description, alt text, JSON-LD organization and FAQ data

## Important: the contact form has no backend

The form validates in the browser only. It never claims that a message was sent. After valid input, it shows a `mailto:` link that opens the visitor's email application with the details filled in.

To make it send directly, connect a backend or form service, then replace the success block in `setupContactForm()` inside `js/script.js`.

## Run locally

Open `index.html` directly in a modern browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No build step, package installation or third-party libraries are required.

## Customize

- Edit colors and spacing in the `:root` block at the top of `css/style.css`.
- Edit program descriptions and focus areas in `setupProgramDialogs()` in `js/script.js`.
- Update card text directly in `index.html`.
- Replace sample-labelled items only after confirming current offerings with Veda Technology.
- Add real social links only after verifying them; only verified links are included.

## Git and GitHub workflow

This folder is ready to be placed under version control:

```bash
git init
git add .
git commit -m "Build Veda Technology responsive business website"
git remote add origin <your-repository-url>
git push -u origin main
```

## Responsive checklist

Tested layout targets:

- Mobile: 375 px and 640 px
- Tablet: 768 px and 980 px
- Desktop: 1280 px and above

Checks to repeat after edits:

- Hamburger opens, closes and traps no focus incorrectly
- All internal links land below the sticky header
- FAQ opens and closes with mouse and keyboard
- Program dialog opens, closes and restores focus
- Contact form shows errors and the honest mailto success state
- No horizontal scrolling at narrow widths
- Browser console shows no errors
