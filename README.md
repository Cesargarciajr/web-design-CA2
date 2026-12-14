# Emerald Escapes

A responsive website for **Emerald Escapes**, a fictional Irish tour company offering small, locally led experiences, from a county hurling final to a Doolin pub tour and the Irish Weather Optimism Tour.

**Live site:** https://cesargarciajr.github.io/web-design-CA2/

Group project for **Web Design and Client Side Scripting**, Higher Diploma in Computing, National College of Ireland.

## Pages

| Page | What it does |
|---|---|
| **Home** (`index.html`) | Hero, three featured experiences and an interactive "Your Adventure Starts Here" section |
| **About** (`about.html`) | Mission, values, how booking works, testimonials and a filterable FAQ |
| **Experiences** (`experiences.html`) | All 15 experiences with category and price filters, favourites and a details pop-up |
| **Contact & Booking** (`contact.html`) | Enquiry form with validation and a confirmation pop-up before sending |

## Features

- **Filter experiences** by category and maximum price, with a live result count, a "no results" message and a reset button
- **Experience details** in a pop-up, with an "Enquire" link that pre-selects that experience in the contact form
- **Favourites** that are remembered between visits (`localStorage`)
- **Enquiry form** with HTML5 and custom JavaScript validation, error messages beside each field, and different rules for booking enquiries
- **Confirmation pop-up** so the user can review their details, go back and edit, or confirm and send
- **Dark mode** on every page, remembered between visits
- Responsive at mobile, tablet and desktop sizes, with a skip link, labelled form fields, ARIA states and a visible keyboard focus outline

> This is a demonstration site. No enquiry is sent and no booking or payment is made.

## Built with

- HTML5 and CSS3
- [Bootstrap 5.3](https://getbootstrap.com/), customised through its CSS variables
- Vanilla JavaScript (no frameworks)
- [Font Awesome](https://fontawesome.com/) icons and [Google Fonts](https://fonts.google.com/) (Poppins and Inter)
- Hosted on GitHub Pages

## Project structure

```
index.html         home.css          home.js
about.html         about.css         about.js
experiences.html   experiences.css   experiences.js
contact.html       contact.css       contact.js
style.css          shared styles and theme colours
theme.js           shared dark mode (loaded in <head>)
images/            photos and favicon
```

Each page has its own CSS and JavaScript file. Shared styles live in `style.css` and the dark-mode toggle lives in `theme.js`.

## Running locally

No build step is needed. Either:

- open `index.html` in a browser, or
- use the VS Code **Live Server** extension for automatic reloading.

## Team

| Member | Main contribution |
|---|---|
| _Name_ | _e.g. Home page_ |
| _Name_ | _e.g. About page_ |
| _Name_ | _e.g. Experiences page_ |
| _Name_ | _e.g. Contact & Booking page_ |

## Image credits

Photographs are used for educational purposes only. See the project report for sources.
