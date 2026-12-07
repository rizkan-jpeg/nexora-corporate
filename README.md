# NEXORA — Engineering Company Profile

A company-profile website for **NEXORA**, a fictional structural and infrastructure engineering consultancy. It is a concept project built for my web development portfolio.

![NEXORA home page](docs/desktop-01-home.png)

**Live demo:** [https://rizkan-jpeg.github.io/nexora-corporate/](https://rizkan-jpeg.github.io/nexora-corporate/)

## Features

- Five pages: Home, Company, Services, Projects, Contact
- Editorial, grid-based design with a wide display typeface, a mono label system and one accent colour
- Project gallery with category filter and a keyboard-accessible lightbox (← → Esc)
- Service list with an image preview that follows the cursor (desktop)
- Enquiry form with client-side validation; entries are saved to `localStorage` and nothing is sent
- Scroll-reveal and count-up animations that respect `prefers-reduced-motion`
- Responsive from 360 px, with a mobile menu, skip link and visible focus states

| Projects gallery | Mobile |
|---|---|
| ![Projects](docs/desktop-03-projects.png) | <img src="docs/mobile-01-home.png" width="260" alt="Mobile home"> |

## Tech stack

HTML5 · CSS3 (custom properties, grid, `color-mix`) · vanilla JavaScript · Google Fonts (Archivo, IBM Plex Mono). There is no framework and no build step.

## Run locally

```bash
git clone https://github.com/rizkan-jpeg/nexora-corporate.git
cd nexora-corporate
python3 -m http.server 8000   # or open index.html directly
```

Then open http://localhost:8000.

## Project structure

```
index.html  about.html  services.html  projects.html  contact.html
css/style.css     # design tokens, layout, components
js/main.js        # menu, reveal, gallery filter + lightbox, form validation
assets/           # favicon
docs/             # screenshots
```

## Notes

- NEXORA, its projects, staff names and figures are fictional. The address and email (`.example` domain) are not real.
- Built with the help of an AI coding assistant; I designed the direction, reviewed and tested the result.

## Photo credits

All photos come from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license) and are loaded from the Unsplash CDN. They illustrate the concept and do not show NEXORA work.

Anders Jildén · CHUTTERSNAP · Paul Menz · Jared Murray · Fiqih Alfarish · Wes Hicks · Toni Reed · ThisisEngineering · Jerry Chen · Jonny James · David · Ricardo Gomez Angel · Luke Besley · Alexandra Tamba · Mason Kimbarovsky

## License

Code: MIT. Photos remain under the Unsplash License.
