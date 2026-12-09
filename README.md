# Yatin Danani · Portfolio

Live: https://yatindanani.github.io

Personal portfolio for Yatin Danani, Combined Computer Science and Mathematics (Co-op) student at the University of Victoria.

## Sections

The homepage is a neural network you scroll through. A Three.js network (loaded from cdnjs) sits fixed behind the page and the camera moves layer by layer:

- **Hero**: the whole network spinning; drag to rotate, hover a neuron to name it
- **Layer 1 · Inputs**: every skill, wired to the work that used it
- **Layer 2 · Hidden**: roles (PS&Co Data Lab, UVic safety research, GAIDG Lab) and projects; each card runs a forward pass as it scrolls into view
- **Layer 3 · Outputs**: results, each traceable back to its tools
- **Converged**: contact

A training readout (epoch, loss and a loss curve) follows scroll progress. Without WebGL the page falls back to a static glow, and reduced-motion settings stop the animation.

## Project write-ups

`projects/` holds one page per project (Puck Prep, Rental Housing Analytics, Medical Clinic System, 3D Park Scene, failure-mode similarity research, RL energy dispatch). Each page shares `projects/case.css` and draws its architecture as an interactive network with `projects/case.js` from the JSON in the page.

## Stack

Static HTML, CSS and vanilla JS, plus Three.js r128 from cdnjs for the 3D network. Fonts: Space Grotesk and Inter from Google Fonts. No build step. Dark theme throughout; responsive down to 360px (on phones the network becomes a dimmed backdrop).

## Deploy

Push to `main`; GitHub Pages serves the repository root.
