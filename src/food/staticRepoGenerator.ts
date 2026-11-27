import JSZip from 'jszip';
import {
  CATEGORIES,
  MENU_ITEMS,
  PROMO_OFFERS,
  RESTAURANTS,
  TESTIMONIALS,
} from './foodData';
import { FOOD_SVG_ASSETS } from './foodSvgAssets';

export interface StaticProjectFile {
  path: string;
  language: 'html' | 'css' | 'markdown' | 'svg';
  description: string;
  content: string;
}

export interface FoodRepoConfig {
  studentName: string;
  rollNumber: string;
  university: string;
  githubUsername: string;
  repoName: string;
  email: string;
}

export const DEFAULT_FOOD_REPO_CONFIG: FoodRepoConfig = {
  studentName: 'Bablu Kumar',
  rollNumber: '2601730322',
  university: 'K.R. Mangalam University',
  githubUsername: 'erby079',
  repoName: 'food-delivery-app-',
  email: 'erby079@gmail.com',
};

export function getFoodRepoUrl(config: FoodRepoConfig): string {
  const user = config.githubUsername.trim() || 'erby079';
  const repo = config.repoName.trim() || 'food-delivery-app-';
  return `https://github.com/${user}/${repo}`;
}

export function getFoodPagesUrl(config: FoodRepoConfig): string {
  const user = config.githubUsername.trim() || 'erby079';
  const repo = config.repoName.trim() || 'food-delivery-app-';
  return `https://${user}.github.io/${repo}/`;
}

export function generateFoodStaticHtml(config: FoodRepoConfig): string {
  const categoryCards = CATEGORIES.map(
    (cat) => `        <a href="#restaurants" class="category-card">
          <span class="category-name">${cat.label}</span>
          <span class="category-sub">${cat.tagline}</span>
        </a>`
  ).join('\n');

  const restaurantCards = RESTAURANTS.map(
    (r) => `        <article class="card restaurant-card">
          <div class="card-media">
            <img src="images/${FOOD_SVG_ASSETS[r.imageKey].filename}" alt="${FOOD_SVG_ASSETS[r.imageKey].alt}" width="480" height="320" loading="lazy">
          </div>
          <div class="card-body">
            <h3>${r.name}</h3>
            <p class="muted">${r.cuisines}</p>
            <p class="card-meta"><span>★ ${r.rating.toFixed(1)}</span> · <span>${r.deliveryTime}</span> · <span>₹${r.priceForTwo} for two</span></p>
          </div>
        </article>`
  ).join('\n');

  const menuCards = MENU_ITEMS.slice(0, 6)
    .map(
      (item) => `            <article class="card menu-card">
              <div class="card-media">
                <img src="images/${FOOD_SVG_ASSETS[item.imageKey].filename}" alt="${item.name} from ${item.restaurantName}" width="480" height="320" loading="lazy">
              </div>
              <div class="card-body">
                <p class="kicker">${item.restaurantName} · ${item.isVeg ? 'Veg' : 'Non-Veg'}</p>
                <h3>${item.name}</h3>
                <p class="muted">${item.description}</p>
                <div class="menu-footer">
                  <span class="price">₹${item.price}</span>
                  <a href="#order-form" class="btn-outline">Order Item</a>
                </div>
              </div>
            </article>`
    )
    .join('\n');

  const promoCards = PROMO_OFFERS.map(
    (offer) => `        <article class="promo-card">
          <p class="promo-code">Code: ${offer.code}</p>
          <h3>${offer.title}</h3>
          <p class="muted">${offer.subtitle}</p>
        </article>`
  ).join('\n');

  const testimonialCards = TESTIMONIALS.map(
    (t) => `        <article class="testimonial-card">
          <div class="avatar" aria-hidden="true">${t.initials}</div>
          <p class="stars" aria-label="${t.rating} out of 5 stars">★★★★★</p>
          <blockquote>"${t.quote}"</blockquote>
          <p class="reviewer"><strong>${t.name}</strong> · ${t.role}</p>
        </article>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Foodie — Responsive Food Delivery App built with semantic HTML5 and CSS3 Flexbox & Grid.">
  <title>Foodie — Delicious Food, Delivered to You</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a href="#top" class="brand" aria-label="Foodie Home">Foodie</a>
      <nav class="primary-nav" aria-label="Primary Navigation">
        <ul class="nav-list">
          <li><a href="#categories">Categories</a></li>
          <li><a href="#restaurants">Restaurants</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#offers">Offers</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#order-form">Order</a></li>
        </ul>
      </nav>
      <a href="#order-form" class="btn-primary">Order Now</a>
    </div>
  </header>

  <main id="main-content">
    <!-- Hero Banner -->
    <section id="top" class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">Fresh kitchens near you · Under 30 min delivery</p>
          <h1>Delicious food, delivered to you</h1>
          <p class="hero-lead">
            Order from your favorite restaurants and get your meal delivered fast, fresh, and hot.
            Discover the best food in your city with Foodie!
          </p>
          <div class="hero-actions">
            <a href="#menu" class="btn-primary">Order Now</a>
            <a href="#restaurants" class="btn-secondary">Explore Restaurants</a>
          </div>
        </div>
        <div class="hero-visual">
          <img src="images/${FOOD_SVG_ASSETS['hero-platter'].filename}" alt="${FOOD_SVG_ASSETS['hero-platter'].alt}" width="640" height="440">
        </div>
      </div>

      <!-- Location & Category Search Bar -->
      <div class="container">
        <form class="search-bar" action="#restaurants" method="get" aria-label="Search restaurants and cuisines">
          <div class="search-field">
            <label for="search-location" class="sr-only">Enter your location</label>
            <input id="search-location" name="location" type="text" placeholder="Enter your location (e.g. Gurugram, Sohna Road)">
          </div>
          <div class="search-field">
            <label for="search-category" class="sr-only">Choose category</label>
            <select id="search-category" name="category">
              <option value="all">All Categories</option>
              <option value="pizza">Pizza</option>
              <option value="burgers">Burgers</option>
              <option value="sushi">Sushi</option>
              <option value="indian">Indian</option>
              <option value="chinese">Chinese</option>
              <option value="desserts">Desserts</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">Search</button>
        </form>
      </div>
    </section>

    <!-- Browse by Category -->
    <section id="categories" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Browse by Category</h2>
          <p class="muted">Explore curated kitchens by cuisine</p>
        </div>
        <div class="category-grid">
${categoryCards}
        </div>
      </div>
    </section>

    <!-- Featured Restaurants -->
    <section id="restaurants" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>Featured Restaurants</h2>
          <p class="muted">Top-rated partner kitchens in your neighborhood</p>
        </div>
        <div class="restaurant-grid">
${restaurantCards}
        </div>
      </div>
    </section>

    <!-- Menu with Semantic Filter Sidebar -->
    <section id="menu" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Popular Menu Items</h2>
          <p class="muted">Freshly prepared signature dishes ready for fast dispatch</p>
        </div>
        <div class="menu-layout">
          <aside class="filter-sidebar" aria-label="Menu Filters">
            <h3>Filter Menu</h3>
            <fieldset>
              <legend>Cuisine</legend>
              <label class="check-row"><input type="checkbox" checked> Pizza &amp; Italian</label>
              <label class="check-row"><input type="checkbox" checked> Burgers &amp; Sides</label>
              <label class="check-row"><input type="checkbox" checked> Sushi &amp; Asian</label>
              <label class="check-row"><input type="checkbox" checked> Indian Curries</label>
            </fieldset>
            <fieldset>
              <legend>Dietary &amp; Price</legend>
              <label class="check-row"><input type="checkbox"> Pure Veg Only</label>
              <label class="check-row"><input type="checkbox"> Under ₹300</label>
              <label class="check-row"><input type="checkbox"> Chef Specials</label>
            </fieldset>
          </aside>
          <div class="menu-grid">
${menuCards}
          </div>
        </div>
      </div>
    </section>

    <!-- Promo Offers -->
    <section id="offers" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>Promo Offers</h2>
          <p class="muted">Save more on every weekday and weekend order</p>
        </div>
        <div class="promo-grid">
${promoCards}
        </div>
      </div>
    </section>

    <!-- Customer Testimonials -->
    <section id="testimonials" class="section">
      <div class="container">
        <div class="section-head">
          <h2>What Our Customers Say</h2>
          <p class="muted">Verified reviews from hungry diners across the city</p>
        </div>
        <div class="testimonial-grid">
${testimonialCards}
        </div>
      </div>
    </section>

    <!-- Order & Delivery Inquiry Form -->
    <section id="order-form" class="section section-alt">
      <div class="container form-container">
        <div class="section-head">
          <h2>Quick Delivery Order &amp; Inquiry</h2>
          <p class="muted">Place a custom catering request or schedule your next meal delivery.</p>
        </div>
        <form class="order-form" action="#" method="post">
          <div class="form-row">
            <div class="form-group">
              <label for="customer-name">Full Name</label>
              <input id="customer-name" name="name" type="text" required placeholder="e.g. Bablu Kumar">
            </div>
            <div class="form-group">
              <label for="customer-email">Email Address</label>
              <input id="customer-email" name="email" type="email" required placeholder="you@example.com">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="customer-address">Delivery Address</label>
              <input id="customer-address" name="address" type="text" required placeholder="House / Hostel, Street, City">
            </div>
            <div class="form-group">
              <label for="customer-cuisine">Preferred Cuisine</label>
              <select id="customer-cuisine" name="cuisine" required>
                <option value="">Select a cuisine</option>
                <option value="pizza">Pizza</option>
                <option value="burgers">Burgers</option>
                <option value="sushi">Sushi</option>
                <option value="indian">Indian</option>
                <option value="chinese">Chinese</option>
                <option value="desserts">Desserts</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="customer-notes">Delivery Instructions</label>
            <textarea id="customer-notes" name="notes" rows="3" placeholder="Spice preference, gate code, or promo code (e.g. WELCOME30)"></textarea>
          </div>
          <button type="submit" class="btn-primary">Confirm Delivery Request</button>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <a href="#top" class="brand">Foodie</a>
        <p class="footer-note">Web Dev I Lab Assignment 5 Capstone · ${config.studentName} (Roll ${config.rollNumber}, ${config.university})</p>
      </div>
      <div class="footer-links">
        <a href="#categories">Categories</a>
        <a href="#restaurants">Restaurants</a>
        <a href="#offers">Offers</a>
        <a href="mailto:${config.email}">${config.email}</a>
      </div>
      <div class="social-links" aria-label="Social Media">
        <a href="https://github.com/${config.githubUsername}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.26 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
        </a>
        <a href="#top" aria-label="Instagram">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
        </a>
        <a href="#order-form" aria-label="Contact Support">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
        </a>
      </div>
    </div>
    <p class="copyright">&copy; 2026 Foodie. All rights reserved.</p>
  </footer>
</body>
</html>
`;
}

export function generateFoodStaticCss(): string {
  return `/* Foodie — Web Dev I Lab Assignment 5 Capstone Stylesheet
 * Pure CSS3 with :root custom properties, Flexbox, CSS Grid, transitions,
 * keyframe animation, and responsive breakpoints (>=1024px, <=768px, <=480px).
 */

:root {
  --color-bg: #ffffff;
  --color-surface: #fafafa;
  --color-blush: #fff4f2;
  --color-ink: #18181b;
  --color-muted: #52525b;
  --color-border: #e4e4e7;
  --color-accent: #e5483f;
  --color-accent-hover: #c93830;
  --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --space-sm: 0.75rem;
  --space-md: 1.5rem;
  --space-lg: 3rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --max-width: 75rem;
  --transition: all 0.25s ease;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--color-ink);
  background-color: var(--color-bg);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  background: var(--color-ink);
  color: #ffffff;
  padding: 0.65rem 1rem;
  z-index: 100;
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
  border-radius: 0.5rem;
}

.container {
  width: min(92%, var(--max-width));
  margin-inline: auto;
}

/* Keyframe animation for Hero entrance */
@keyframes heroFadeUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Header & Navigation (Flexbox) */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 4.5rem;
}

.brand {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-accent);
  letter-spacing: -0.02em;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-list a {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-muted);
  transition: var(--transition);
}

.nav-list a:hover,
.nav-list a:focus-visible {
  color: var(--color-accent);
}

/* Buttons */
.btn-primary,
.btn-secondary,
.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.35rem;
  font-size: 0.9375rem;
  font-weight: 600;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: var(--transition);
}

.btn-primary {
  background: var(--color-accent);
  color: #ffffff;
}

.btn-primary:hover {
  background: var(--color-accent-hover);
  transform: translateY(-2px);
}

.btn-secondary {
  background: #ffffff;
  color: var(--color-ink);
  border-color: var(--color-border);
}

.btn-secondary:hover {
  border-color: var(--color-ink);
}

.btn-outline {
  padding: 0.45rem 0.9rem;
  font-size: 0.85rem;
  border-color: var(--color-border);
  color: var(--color-ink);
}

.btn-outline:hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #ffffff;
}

/* Hero Banner */
.hero {
  background: var(--color-blush);
  padding: 3.5rem 0 3rem;
  border-bottom: 1px solid var(--color-border);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: 2.5rem;
  animation: heroFadeUp 0.6s ease both;
}

.hero-kicker {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-accent);
}

.hero h1 {
  margin: 0 0 1rem;
  font-size: clamp(2.1rem, 4vw, 3.25rem);
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.hero-lead {
  margin: 0 0 1.75rem;
  max-width: 36rem;
  color: var(--color-muted);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.hero-visual img {
  border-radius: var(--radius-lg);
  box-shadow: 0 18px 40px rgba(24, 24, 27, 0.12);
}

/* Search Bar */
.search-bar {
  margin-top: 2.5rem;
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 6px 24px rgba(24, 24, 27, 0.05);
}

.search-field {
  flex: 1;
}

.search-bar input,
.search-bar select {
  width: 100%;
  padding: 0.7rem 0.9rem;
  font-family: inherit;
  font-size: 0.9375rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: #ffffff;
  color: var(--color-ink);
}

/* Sections & Grids */
.section {
  padding: 4rem 0;
}

.section-alt {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.section-head {
  margin-bottom: 2rem;
}

.section-head h2 {
  margin: 0 0 0.35rem;
  font-size: 1.75rem;
  letter-spacing: -0.02em;
}

.muted {
  color: var(--color-muted);
  margin: 0;
  font-size: 0.9375rem;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1rem;
}

.category-card {
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.25rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  transition: var(--transition);
}

.category-card:hover {
  border-color: var(--color-accent);
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(229, 72, 63, 0.1);
}

.category-name {
  font-weight: 700;
  font-size: 1rem;
}

.category-sub {
  font-size: 0.8rem;
  color: var(--color-muted);
}

.restaurant-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: var(--transition);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(24, 24, 27, 0.08);
}

.card-media {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--color-surface);
}

.card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 1.25rem;
}

.card-body h3 {
  margin: 0 0 0.35rem;
  font-size: 1.1rem;
}

.card-meta {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-ink);
}

/* Menu Layout with Sidebar */
.menu-layout {
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 2rem;
  align-items: start;
}

.filter-sidebar {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
}

.filter-sidebar h3 {
  margin: 0 0 1rem;
  font-size: 1.05rem;
}

.filter-sidebar fieldset {
  border: none;
  padding: 0;
  margin: 0 0 1.25rem;
}

.filter-sidebar legend {
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.check-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-muted);
  margin-bottom: 0.4rem;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.kicker {
  margin: 0 0 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-accent);
}

.menu-footer {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price {
  font-weight: 700;
  font-size: 1.05rem;
}

/* Promo & Testimonials */
.promo-grid,
.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.promo-card {
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  transition: var(--transition);
}

.promo-card:hover {
  border-color: var(--color-accent);
}

.promo-code {
  margin: 0 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-accent);
}

.promo-card h3 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
}

.testimonial-card {
  background: var(--color-blush);
  border: 1px solid #fecdd3;
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  text-align: center;
}

.avatar {
  width: 3rem;
  height: 3rem;
  margin: 0 auto 0.75rem;
  border-radius: 50%;
  background: var(--color-accent);
  color: #ffffff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stars {
  margin: 0 0 0.75rem;
  color: #d97706;
  letter-spacing: 0.1em;
}

.testimonial-card blockquote {
  margin: 0 0 1rem;
  font-size: 0.9375rem;
  color: var(--color-ink);
}

.reviewer {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

/* Order Form */
.form-container {
  max-width: 48rem;
}

.order-form {
  background: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.85rem;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.7rem 0.9rem;
  font-family: inherit;
  font-size: 0.9375rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
}

/* Footer */
.site-footer {
  background: #18181b;
  color: #e4e4e7;
  padding: 3rem 0 2rem;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid #27272a;
}

.footer-note {
  margin: 0.4rem 0 0;
  font-size: 0.85rem;
  color: #a1a1aa;
}

.footer-links,
.social-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  font-size: 0.9rem;
}

.footer-links a:hover,
.social-links a:hover {
  color: #ffffff;
}

.copyright {
  text-align: center;
  margin: 1.5rem 0 0;
  font-size: 0.8rem;
  color: #a1a1aa;
}

/* Responsive Breakpoint 1: Desktop / Compact Laptop (<=1024px) */
@media (max-width: 1024px) {
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .restaurant-grid,
  .menu-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .menu-layout {
    grid-template-columns: 1fr;
  }
}

/* Responsive Breakpoint 2: Tablet (<=768px) — stack header & single-column grids */
@media (max-width: 768px) {
  .header-inner {
    flex-direction: column;
    padding: 1rem 0;
    gap: 0.75rem;
  }

  .nav-list {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }

  .hero-grid,
  .restaurant-grid,
  .menu-grid,
  .promo-grid,
  .testimonial-grid,
  .form-row {
    grid-template-columns: 1fr;
  }

  .search-bar {
    flex-direction: column;
    align-items: stretch;
  }
}

/* Responsive Breakpoint 3: Mobile (<=480px) */
@media (max-width: 480px) {
  html {
    font-size: 15px;
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .order-form {
    padding: 1.25rem;
  }
}
`;
}

export function generateFoodReadme(config: FoodRepoConfig): string {
  const repoUrl = getFoodRepoUrl(config);
  const pagesUrl = getFoodPagesUrl(config);

  return `# Foodie — Responsive Food Delivery App (Web Dev I Lab Assignment 5 Capstone)

## Project Details

- **Project Title:** Foodie — Food Delivery Web Interface
- **Theme Chosen:** Food Delivery App (Theme #4 from Capstone Projects PDF)
- **Student:** ${config.studentName}
- **Roll Number:** ${config.rollNumber}
- **University:** ${config.university}
- **Repository:** ${repoUrl}
- **Live GitHub Pages URL:** ${pagesUrl}

## Sections Implemented

1. **Header & Semantic Navigation (\`<header>\`, \`<nav>\`):** Skip-to-main-content accessibility link, brand wordmark, internal navigation links, and primary Order Now action aligned with CSS Flexbox.
2. **Hero Banner & Search Form:** Split responsive banner with keyframe fade-up animation (\`@keyframes heroFadeUp\`), location & category search form, and custom vector culinary illustration.
3. **Browse by Category:** 6-column responsive CSS Grid covering Pizza, Burgers, Sushi, Indian, Chinese, and Desserts.
4. **Featured Restaurants:** Semantic \`<article>\` cards showcasing Pizza Palace, Burger Hub, Sushi World, Spice Route, Wok & Roll, and Sweet Cravings with ratings and delivery estimates.
5. **Popular Menu Items & Filter Sidebar (\`<aside>\`):** Two-column CSS Grid pairing a visual cuisine/dietary filter sidebar with signature dish cards.
6. **Promo Offers & Customer Testimonials:** 3-column grids featuring promotional codes and verified diner reviews.
7. **Delivery Order & Inquiry Form (\`<form>\`):** Accessible form with explicit \`<label>\` associations, \`required\` fields, and placeholders.
8. **Footer (\`<footer>\`):** Contact links, accessible SVG social icons, and copyright details.

## Layout Techniques & Breakpoints

- **CSS Variables (\`:root\`):** Centralized colors, typography, spacing, border radius, and transition variables.
- **Flexbox & CSS Grid:** Flexbox for header, footer, and card rows; CSS Grid for hero, categories, restaurants, menu layout, offers, and testimonials.
- **Responsive Breakpoints:**
  - **Desktop (\`>= 1024px\`):** Full multi-column grids (6-col categories, 3-col cards, sidebar + 3-col menu).
  - **Tablet (\`<= 768px\`):** Header items stack vertically; multi-column grids collapse to single-column for clean readability.
  - **Mobile (\`<= 480px\`):** Base root font-size adjusts to \`15px\`, 2-column compact category grid, and full-width touch controls.

## Folder Structure

\`\`\`text
${config.repoName}/
├── index.html
├── style.css
├── README.md
└── images/
    ├── hero-platter.svg
    ├── pizza-palace.svg
    ├── burger-hub.svg
    ├── sushi-world.svg
    ├── spice-route.svg
    ├── wok-roll.svg
    └── sweet-cravings.svg
\`\`\`

## How to Open & View

1. **Locally:** Clone the repository and open \`index.html\` in any modern browser.
2. **GitHub Pages:** Enable **Settings -> Pages -> Deploy from a branch -> \`main\` / \`/(root)\`**, then visit ${pagesUrl}.
`;
}

export function generateFoodStaticRepoFiles(
  config: FoodRepoConfig
): StaticProjectFile[] {
  const imageFiles: StaticProjectFile[] = Object.values(FOOD_SVG_ASSETS).map(
    (asset) => ({
      path: `images/${asset.filename}`,
      language: 'svg',
      description: asset.alt,
      content: asset.svg,
    })
  );

  return [
    {
      path: 'index.html',
      language: 'html',
      description: 'Semantic HTML5 Food Delivery App with header, nav, hero, categories, restaurants, aside filter menu, offers, testimonials, form, and footer.',
      content: generateFoodStaticHtml(config),
    },
    {
      path: 'style.css',
      language: 'css',
      description: 'Pure CSS3 stylesheet with :root variables, Flexbox, CSS Grid, hover transitions, @keyframes animation, and 3 responsive breakpoints.',
      content: generateFoodStaticCss(),
    },
    {
      path: 'README.md',
      language: 'markdown',
      description: 'Lab Assignment 5 documentation covering theme, sections, breakpoints, layout techniques, and run instructions.',
      content: generateFoodReadme(config),
    },
    ...imageFiles,
  ];
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function generateFoodPushScript(
  config: FoodRepoConfig,
  files: StaticProjectFile[]
): string {
  const user = config.githubUsername.trim() || 'erby079';
  const repo = config.repoName.trim() || 'food-delivery-app-';
  const remoteUrl = `https://github.com/${user}/${repo}.git`;
  const pagesUrl = getFoodPagesUrl(config);

  const fileWrites = files
    .map((file) => {
      const encoded = toBase64Utf8(file.content);
      return `cat <<'B64EOF' | base64 -d > "${file.path}"\n${encoded}\nB64EOF`;
    })
    .join('\n\n');

  return `#!/usr/bin/env bash
# Web Dev I Lab Assignment 5 — Food Delivery App (Foodie)
# All-in-One Builder & GitHub Push Script
# Student: ${config.studentName} (Roll ${config.rollNumber})
# Target Repository: https://github.com/${user}/${repo}
set -euo pipefail

REPO_DIR="${repo}"
mkdir -p "$REPO_DIR/images"
cd "$REPO_DIR"

echo "Creating ${files.length} pure HTML5/CSS3 capstone files in $(pwd)..."

${fileWrites}

if [[ ! -d ".git" ]]; then
  git init -b main
fi

git config user.name "${config.studentName}"
git config user.email "${config.email}"

# Commit 1: Image assets
git add images/
git commit -m "assets: add custom SVG culinary illustrations in images/"

# Commit 2: Semantic HTML5 layout
git add index.html
git commit -m "feat: add semantic HTML5 Food Delivery App structure (index.html)"

# Commit 3: Responsive CSS3 stylesheet
git add style.css
git commit -m "style: add responsive CSS3 Flexbox, Grid, animations, and breakpoints"

# Commit 4: Documentation
git add README.md
git commit -m "docs: add Lab Assignment 5 README with breakpoints and run guide"

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  gh repo view "${user}/${repo}" >/dev/null 2>&1 || gh repo create "${repo}" --public --source=. --remote=origin
  git remote set-url origin "${remoteUrl}" 2>/dev/null || git remote add origin "${remoteUrl}"
  git push -u origin main
else
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "${remoteUrl}"
  else
    git remote add origin "${remoteUrl}"
  fi
  echo "Pushing to ${remoteUrl}..."
  echo "Make sure the public repo '${repo}' exists on github.com/${user} first."
  git push -u origin main
fi

echo ""
echo "=================================================="
echo "Repository URL: https://github.com/${user}/${repo}"
echo "Enable Pages:   https://github.com/${user}/${repo}/settings/pages"
echo "Live Site URL:  ${pagesUrl}"
echo "=================================================="
`;
}

export async function downloadFoodRepoZip(
  config: FoodRepoConfig,
  files: StaticProjectFile[],
  pushScript: string
): Promise<string> {
  const zip = new JSZip();
  const repo = config.repoName.trim() || 'food-delivery-app-';
  const root = zip.folder(repo);

  if (!root) {
    throw new Error('Could not initialize ZIP archive.');
  }

  for (const file of files) {
    root.file(file.path, file.content);
  }

  root.file(`create_and_push_${repo}.sh`, pushScript, {
    unixPermissions: '755',
  });

  const blob = await zip.generateAsync({ type: 'blob', platform: 'UNIX' });
  const filename = `${repo}.zip`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  return filename;
}
