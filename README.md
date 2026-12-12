# The Green Jar
The Green Jar — Organic Moringa Powder

A responsive, static e-commerce landing page for **The Green Jar**, a fictional premium organic moringa powder brand. The website presents products, health benefits, nutritional information, account modals, and a simulated checkout flow in a polished green-and-gold visual theme.

## Preview

Open `index.html` in a browser or serve the project from a local web server.

## Table of Contents

- [Features](#features)
- [Page Structure](#page-structure)
- [Route and Section Endpoints](#route-and-section-endpoints)
- [JavaScript Functions](#javascript-functions)
- [User Flows](#user-flows)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Browser Support](#browser-support)
- [Demo and Integration Limitations](#demo-and-integration-limitations)
- [Customization](#customization)
- [Accessibility](#accessibility)
- [Contributing](#contributing)
- [License](#license)

## Features

- Fixed, responsive navigation bar
- Light and dark themes with `localStorage` persistence
- Animated 3D-style SVG product artwork
- Editable hero message
- Two moringa product cards
- Product-to-cart interaction
- Dynamic order summary and cart total
- Login and sign-up modal
- Payment-details form with card-number formatting
- Simulated payment processing state and success confirmation
- Scroll-triggered fade-in animations using `IntersectionObserver`
- Responsive desktop, tablet, and mobile layouts
- Social and support links in the footer
- Google Fonts integration for Inter and Playfair Display

## Page Structure

The entire website is contained in `index.html` and divided into the following sections:

| Section | HTML ID | Purpose |
| --- | --- | --- |
| Hero | `#hero` | Brand introduction and primary calls to action |
| Products | `#products` | Classic and Gold product listings |
| Benefits | `#benefits` | Twelve benefits of moringa |
| Ingredients | `#ingredients` | Nutritional information per 100 g |
| Checkout | `#checkout` | Cart summary and simulated payment form |
| Footer | `<footer>` | Contact details, social links, and secondary navigation |
| Authentication | `#auth-modal` | Login and sign-up modal |

## Route and Section Endpoints

This project does not use a backend or URL routing framework. Navigation uses hash-based anchors that correspond to elements in `index.html`.

| Endpoint | Target | Navigation source |
| --- | --- | --- |
| `/index.html#hero` | Hero section | Brand, Home, footer brand |
| `/index.html#products` | Product collection | Products, Shop-related links |
| `/index.html#benefits` | Health benefits | Benefits navigation |
| `/index.html#ingredients` | Nutrition facts | Ingredients navigation |
| `/index.html#checkout` | Secure checkout | Shop, Add to Cart, Shop Now |

Hash endpoints can be accessed directly, for example:

```text
http://localhost:5500/index.html#products
http://localhost:5500/index.html#checkout
```

### External destinations

The footer includes example external destinations:

| Service | Destination |
| --- | --- |
| Instagram | `https://instagram.com` |
| Facebook | `https://facebook.com` |
| X / Twitter | `https://twitter.com` |
| YouTube | `https://youtube.com` |
| WhatsApp | `https://wa.me/919876543210` |
| Google Fonts CSS | `https://fonts.googleapis.com` |

These are placeholders and should be replaced with the brand's real profiles and verified contact information before production use.

## JavaScript Functions

The client-side behavior is implemented in `script.js`.

### Theme

| Function | Description |
| --- | --- |
| `toggleTheme()` | Switches between light and dark themes |
| Theme initializer | Reads `theme` from `localStorage` on page load |

The theme is stored under the `theme` key. Values are:

- Empty string: light theme
- `dark`: dark theme

### Authentication modal

| Function | Description |
| --- | --- |
| `openModal(tab)` | Opens the authentication modal and selects a tab |
| `closeModal()` | Closes the authentication modal |
| `closeModalOutside(event)` | Closes the modal when its backdrop is clicked |
| `switchTab(tab)` | Switches between `login` and `signup` views |
| `handleLogin()` | Validates login fields and shows a success message |
| `handleSignup()` | Validates sign-up fields and requires an eight-character password |

No credentials are transmitted or stored. These functions provide UI feedback only.

### Cart

| Function | Description |
| --- | --- |
| `addToCart(name, priceStr)` | Adds a product to the in-memory cart |
| `renderCart()` | Rebuilds the order summary and recalculates the total |

The cart begins with one Moringa Classic Powder:

```javascript
let cartItems = [
  { name: "Moringa Classic Powder", price: 799, qty: 1 }
];
```

Added items are stored only in the JavaScript array and are lost after a reload.

### Payment

| Function | Description |
| --- | --- |
| `formatCard(input)` | Keeps card input numeric and formats it in four-digit groups |
| `processPayment()` | Validates the name and email, shows a processing state, and simulates success |

The payment action does not send financial data to a server or payment gateway.

### UI behavior

| Function or behavior | Description |
| --- | --- |
| `IntersectionObserver` | Adds `.visible` to `.fade-in` elements as they enter the viewport |
| Card-icon listener | Adds `.active` to a selected payment-method icon |

## User Flows

### Browse and add a product

1. Open the page and navigate to `#products`.
2. Review Moringa Classic or Moringa Gold.
3. Select **Add to Cart**.
4. The cart is updated and the page scrolls smoothly to `#checkout`.

### Change the theme

1. Select the theme toggle in the navigation bar.
2. The `data-theme` attribute on the `<html>` element changes.
3. The selected theme is written to `localStorage`.
4. The selected theme is restored on subsequent page loads.

### Log in or sign up

1. Select **Log in** or **Sign up**.
2. Enter the required fields.
3. For sign-up, use a password containing at least eight characters.
4. A success banner appears as front-end feedback.
5. The modal closes automatically after the success delay.

### Complete checkout

1. Navigate to `#checkout`.
2. Review the in-memory cart summary.
3. Enter the name and email address.
4. Optionally enter phone, card, expiry, and CVV details.
5. Select **Pay Securely Now**.
6. The button changes to a processing state.
7. A simulated success message appears after approximately 2.2 seconds.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Inline SVG for product graphics
- Google Fonts
- Browser `localStorage`
- Browser `IntersectionObserver`

No framework, build tool, database, or package manager is required.

## Project Structure

```text
The Green Jar/
├── index.html    # Page markup, SVG artwork, sections, forms, and modals
├── style.css     # Theme variables, layout, components, and responsive rules
├── script.js     # Theme, modal, cart, payment, and animation behavior
└── README.md     # Project documentation
```

## Getting Started

### Option 1: Open directly

Open `index.html` in a modern browser.

### Option 2: Use a local development server

With Visual Studio Code, install or enable **Live Server**, right-click `index.html`, and select **Open with Live Server**.

Using Python:

```powershell
cd "C:\Users\jaisw\Desktop\The Green Jar"
python -m http.server 5500
```

Then visit:

```text
http://localhost:5500
```

Using Node.js and `npx`:

```powershell
npx serve .
```

## Configuration

### Update products

Edit the product cards in `index.html` and the initial cart in `script.js`.

Product buttons use this pattern:

```html
<button
  class="btn-buy"
  onclick="addToCart('Moringa Gold Premium', '₹1,499')"
>
  Add to Cart
</button>
```

The `name` and displayed price string are passed directly to `addToCart()`. Keep the price string numeric for the parser to calculate the value correctly.

### Update theme colors

Modify the CSS variables in `style.css`:

```css
:root {
  --accent: #2d6a1f;
  --accent2: #4a9e30;
  --gold: #c9a84c;
}
```

Dark-theme overrides are defined under:

```css
[data-theme="dark"] {
  /* dark theme variables */
}
```

### Update contact details

Update the footer values in `index.html`:

- Email: `hello@thegreenjar.in`
- Phone: `+91 98765 43210`
- WhatsApp number: `919876543210`

## Browser Support

The page is intended for modern browsers with support for:

- CSS custom properties
- CSS Grid and Flexbox
- `backdrop-filter`
- `IntersectionObserver`
- `localStorage`
- Inline SVG

The layout switches to mobile-friendly footer and content arrangements at `768px`.

## Demo and Integration Limitations

This project is a front-end prototype, not a production e-commerce application.

The following features are simulated:

- User registration and login
- Password reset
- Order confirmation
- Email delivery
- Payment processing
- Payment methods
- Shopping-cart persistence
- Subscription and bundle actions

For production use, implement:

- A backend authentication and session system
- Secure server-side product and inventory endpoints
- A real database
- Persistent server-side cart storage
- A PCI-compliant payment provider
- Server-side order and receipt creation
- Email/SMS notification services
- Input validation and authorization
- HTTPS and security headers
- Real privacy, terms, shipping, returns, and FAQ pages
- Forms that never collect or expose raw card or CVV values

Do not use the displayed payment fields or test flow to collect real card details.

## Customization

Common customization locations:

| Need | File |
| --- | --- |
| Page text and sections | `index.html` |
| Product SVG or labels | `index.html` |
| Colors and typography | `style.css` |
| Layout and breakpoints | `style.css` |
| Theme behavior | `script.js` |
| Modal validation | `script.js` |
| Cart contents and totals | `script.js` |
| Payment simulation | `script.js` |

## Accessibility

Current accessibility considerations include:

- Semantic `nav`, `section`, and `footer` elements
- Form labels associated with inputs
- Text alternatives and titles on icon controls
- Keyboard-focusable buttons and links
- A content-editable hero message
- Reduced motion is not yet explicitly configured

Before production deployment, add:

- An accessible mobile navigation menu
- Visible keyboard-focus styles
- Escape-key support for the modal
- Modal focus trapping and focus restoration
- ARIA dialog attributes for `#auth-modal`
- Real labels for card payment icons
- Form error messaging instead of browser alerts
- Accessible contrast checks for both themes
- Respect for `prefers-reduced-motion`

## Contributing

1. Create a feature branch.
2. Make a focused change.
3. Test desktop and mobile layouts.
4. Test light and dark themes.
5. Verify login, sign-up, cart, and checkout feedback.
6. Submit the change for review.

## License

Add a license file before distributing this project publicly. Until a license is specified, no reuse or redistribution rights are granted.
