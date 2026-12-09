# Yatin Danani · Portfolio

Live: https://yatindanani.github.io

Personal portfolio for Yatin Danani, Combined Computer Science and Mathematics (Co-op) student at the University of Victoria.

## Sections

- **Hero**: current roles and contact
- **Highlights**: key figures from recent work
- **Experience**: PS&Co Data Lab (Digital Analyst co-op), UVic Safety Assurance & NLP research, GAIDG Lab RL research
- **Projects**: Puck Prep, Canadian Rental Housing Analytics, failure-mode similarity research, RL energy dispatch, Meeting Notetaker AI, Medical Clinic System, 3D Park Scene, QR Code Generator
- **Skills** and **Contact**

## Project write-ups

`projects/` holds one page per project (Puck Prep, Rental Housing Analytics, Meeting Notetaker AI, Medical Clinic System, 3D Park Scene, failure-mode similarity research, RL energy dispatch). Each page shares `projects/case.css` and draws its architecture as an interactive network with `projects/case.js` from the JSON in the page.

## Stack

A single static `index.html` (HTML, CSS, vanilla JS). The hero is a live canvas neural network, and the "Trace the network" section maps skills (inputs) to roles and projects (hidden layer) to results (outputs). Fonts: Space Grotesk and Inter from Google Fonts. No build step. It follows the system light/dark setting and is responsive down to 360px.

`profile-web.jpg` is the optimised portrait used on the page; `profile.jpg` is the original.

## Deploy

Push to `main`; GitHub Pages serves the repository root.
