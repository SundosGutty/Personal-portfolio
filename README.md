# Sundos Gutty: content and organic growth portfolio

**Live site: [sundos-gutty-portfolio.netlify.app](https://sundos-gutty-portfolio.netlify.app/)**

My personal portfolio as a **content and organic growth marketer**. It tells one story: I grew an Arabic travel platform from 1.2K to 26.2K followers (2021–2026), and I bring four years of software development and hands-on SEO to how I plan, make and measure content.

I'm open to Social Media Manager, Content Marketing and Organic Growth roles.

![Hero: "I create content people choose to follow", with an Instagram post card](docs/screenshots/hero.jpg)

## What's on the page

- **Hero.** The headline, the growth line (1.2K in 2021 to 26.2K in 2026, +2,083%) and a live-feeling Instagram post card with reactions.
- **Work: "Strategy you can see in the work."** Four case studies, each with the brief, the content and the results:
  1. **TravelMa3Sundos**: my own Arabic travel platform, 1.2K → 26.2K followers.
  2. **Kalimero Catering**: current client, launching now.
  3. **Mendeli Street Hotel**: hospitality brand.
  4. **FeedForward**: an AI side project that turns post performance into content experiments.
- **About.** A timeline from hospitality and fintech development, through SEO, to content and organic growth, with education and training.
- **"Pick a brief."** An interactive section: choose a goal (grow an audience, build a content system, improve organic discovery, prototype with AI) and see the first move I'd make and why.
- **Human.** The person behind the content: food, travel and the details I don't want to lose.
- **Contact.** LinkedIn, email, CV download and Instagram.

<table>
<tr>
<td><img src="docs/screenshots/work.jpg" alt="Work section with four projects and the TravelMa3Sundos case study"></td>
<td><img src="docs/screenshots/briefs.jpg" alt="Interactive 'Pick a brief' section"></td>
</tr>
<tr>
<td><img src="docs/screenshots/about.jpg" alt="About section with career timeline"></td>
<td><img src="docs/screenshots/contact.jpg" alt="Contact section"></td>
</tr>
</table>

<p align="center"><img src="docs/screenshots/mobile.jpg" alt="The portfolio on a phone" width="300"></p>

## How it's built

- **Static site, no framework.** `dist/` holds hand-written HTML, CSS and vanilla JavaScript: the sticky header, mobile menu, skills ticker, page loader, live reactions, typed-code animation and the interactive brief picker.
- **Real work samples.** Reels, carousels and insight screenshots live in `dist/assets/`, and the CV is downloadable as a PDF.
- **Deploy.** Netlify publishes `dist/` (see `netlify.toml`). Every push to `main` goes live.

## Run it locally

```bash
cd dist
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

---

**Sundos Gutty** · [Portfolio](https://sundos-gutty-portfolio.netlify.app/) · [Instagram @travelma3sundos](https://www.instagram.com/travelma3sundos/) · [Creator site](https://travelma3sundos.netlify.app)
