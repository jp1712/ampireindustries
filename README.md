# Ampire Industries Website

A modern, responsive website for **Ampire Industries**, showcasing their services, portfolio, team, testimonials, and contact information.

---

## Table of Contents

* [About](#about)
* [Features](#features)
* [Technologies Used](#technologies-used)
* [Installation](#installation)
* [Folder Structure](#folder-structure)
* [Usage](#usage)
* [Customization](#customization)
* [Contributing](#contributing)
* [License](#license)
* [Contact](#contact)

---

## About

Ampire Industries specializes in **wire products and solutions**, offering high-quality manufacturing, industrial automation wires, electrical & data wires, and packaging services. This website is designed to display:

* Company information and services
* Portfolio of projects and products
* Team members
* Customer testimonials
* Contact form for inquiries

---

## Features

* Responsive design for all devices
* Modern sections: Services, Portfolio, Team, Testimonials, Contact
* Swiper.js carousel for testimonials
* Isotope.js filtering for portfolio
* GLightbox for portfolio image preview
* Animated scroll effects using AOS
* Product quote request modal with product-specific prefill
* Smooth hover effects and brand-color scheme

---

## Technologies Used

* **HTML5**
* **CSS3** (brand colors, Inter, and Raleway)
* **JavaScript**
* **Bootstrap 5**
* **Swiper.js** (Testimonials carousel)
* **Isotope.js** (Portfolio filtering)
* **GLightbox** (Image lightbox)
* **AOS.js** (Scroll animations)
* **Playwright Test** (Chromium responsive and interaction checks)

---

## Local Development

1. Clone the repository:

```bash
git clone https://github.com/jp1712/ampireindustries.git
```

2. Serve the project root with a local static web server and open `index.html`. For example:

```bash
python3 -m http.server 4173
```

The reusable responsive audit configures this server automatically.

## Responsive Browser Tests

The project uses Playwright Test with Chromium and JavaScript. Install the project dependencies and browser once:

```bash
npm install
npx playwright install chromium
```

Run the complete responsive audit:

```bash
npm run test:responsive
```

The suite checks the homepage, product detail, service details, and starter page at 13 desktop, laptop, tablet, and mobile viewport sizes. It records full-page screenshots under `tests/screenshots/final/` and verifies horizontal overflow, page headings, logo/header sizing, image loading, browser errors, navigation, and product quote behavior.

To capture a baseline set or explicitly rerun the final set:

```bash
npm run test:baseline
npm run test:responsive:final
```

Screenshots are generated locally and excluded from version control.

The quote modal and product prefill are tested, but the form's `forms/contact.php` endpoint is not present in this static project; form submission is not verified.

---

## Folder Structure

```
ampireindustries/
│
├── assets/
│   ├── css/
│   ├── img/
│   ├── js/
│   └── vendor/
│
├── index.html
├── product-detail.html
├── service-details.html
├── starter-page.html
├── playwright.config.js
├── package.json
├── tests/
│   └── responsive.spec.js
└── README.md
```

---

## Usage

* Navigate to the **Services** section to view offerings.
* Explore **Portfolio** projects with filtering and image lightbox.
* Check **Team** members and contact them via social links.
* Read **Testimonials** with carousel functionality.
* Use the quote-request interface to specify products and delivery requirements.

---

## Customization

* Update brand colors in `assets/css/main.css`:

```css
--brand-primary: #5E1123;
--brand-secondary: #A88A4A;
```

* Add new portfolio items by following existing HTML structure in the `Portfolio` section.
* Add/remove team members in the `Team` section.
* Customize services in the `Services` section.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contact

* **Email:** [ampireindustries@gmail.com](mailto:ampireindustries@gmail.com)
* **Phone:** 9898947976, 9925092495
* **Address:** R.S NO. 1394 AT: GHUMASAN, TA: KADI, MEHSANA, GUJARAT (India) – 382705

Website designed by [BootstrapMade](https://bootstrapmade.com/) and distributed by [ThemeWagon](https://themewagon.com)
