# De Shoppaz

A responsive multi-page e-commerce storefront built with React and Vite. De Shoppaz lets customers browse products, filter a catalog by category or price, inspect product details, maintain a persistent shopping cart, and review checkout information.

The project is currently a frontend demonstration. Products and inventory are stored locally in the application, while checkout validates customer and delivery details without submitting an order or processing payment to a backend service.

## Features

- Responsive landing page and navigation
- Product catalog with:
  - text search
  - category filtering
  - price sorting
  - featured product sections
- Product detail pages
- Stock and out-of-stock handling
- Slide-out shopping cart
- Cart quantity controls and item removal confirmation
- Persistent cart state using `localStorage`
- Checkout form with:
  - Nigerian phone number validation
  - full-name and delivery-address validation
  - standard or express delivery selection
  - card or bank-transfer selection
  - order summary and delivery fee calculation
- About, contact, FAQ, shipping, returns, privacy, and terms pages
- Responsive desktop and mobile navigation
- Keyboard-accessible cart controls and removal dialog

## Product Categories

- Electronics
- Fashion
- Home & Living
- Beauty

## Tech Stack

- React 19
- React Router
- Vite
- Tailwind CSS
- Heroicons
- React Icons

## Skills Demonstrated

- Building reusable React components and composing a responsive page layout
- Managing application state with React hooks and lifting shared cart state to the app level
- Implementing client-side routing for home, shop, product, checkout, support, and legal pages
- Creating searchable, filterable, sortable product collections
- Handling stock limits, out-of-stock products, cart quantities, and item removal
- Persisting browser state with `localStorage`
- Validating Nigerian phone numbers, customer names, addresses, and checkout selections
- Building accessible navigation, cart controls, focus behavior, and confirmation dialogs
- Applying Tailwind CSS utility classes to create responsive, mobile-first interfaces
- Connecting product details and catalog data from a structured local data source
- Structuring an e-commerce frontend for future API and backend integration

## Project Deliverables

- Complete responsive storefront interface for a fictional multi-category retailer
- Ten-product catalog across electronics, fashion, home, and beauty categories
- Dedicated product detail experience for each catalog item
- Functional search, category filtering, price sorting, and filter reset controls
- Persistent shopping cart with quantity management and stock enforcement
- Checkout interface with delivery and payment selection, price calculations, and form validation
- Responsive navigation and footer with support and legal route links
- FAQ, contact, shipping, returns, privacy, and terms sections
- Social and brand presentation components
- Production-ready Vite build configuration and npm scripts

## Project Structure

```text
shoppazhub/
├── public/
├── src/
│   ├── components/
│   │   ├── socials/
│   │   ├── Cart.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductDetails.jsx
│   │   └── ScrollToTop.jsx
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Categories.jsx
│   │   ├── Checkout.jsx
│   │   ├── Contact.jsx
│   │   ├── FAQ.jsx
│   │   ├── Home.jsx
│   │   ├── Privacy.jsx
│   │   ├── Returns.jsx
│   │   ├── Shipping.jsx
│   │   ├── Shop.jsx
│   │   └── Terms.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Creates an optimized production build in `dist`.

```bash
npm run preview
```

Serves the production build locally for preview.

```bash
npm run lint
```

Runs ESLint across the project.

## How It Works

### Catalog

The product catalog is defined in `src/data/products.js`. The home page and shop page filter and sort this local product data through React state.

### Shopping Cart

The cart is managed at the app level and stored in the browser under the `shoppaz-cart` local-storage key. Quantities cannot exceed the stock value defined for each product.

### Product Details

Selecting a product opens `/products/:productId`. Invalid product IDs redirect users to the home page.

### Checkout

The checkout page calculates:

- Product subtotal
- Standard delivery: ₦2,000
- Express delivery: ₦4,000
- Final grand total

Reviewing an order validates customer name, Nigerian phone number, and delivery address. The current form displays a verified-order summary but does not place or persist a real order.

## Current Limitations

This is a frontend-only project and does not currently include:

- backend or database integration
- authentication or customer accounts
- real order creation or order tracking
- payment gateway processing
- delivery API integration
- functional contact-form submission
- newsletter subscription

Some contact details and policy content are placeholder or presentation content and should be replaced before production use.

## Deployment

Build the project:

```bash
npm run build
```

Deploy the generated `dist` directory to a static host such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

Because the app uses client-side routes, configure the host to rewrite application routes to `index.html`.

## License

No license is currently specified. Add a license before public or commercial distribution.
