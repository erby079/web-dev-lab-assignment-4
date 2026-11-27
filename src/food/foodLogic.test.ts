import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MENU_ITEMS,
  RESTAURANTS,
  calculateCartTotals,
  filterMenuItems,
  filterRestaurants,
} from './foodData';
import {
  DEFAULT_FOOD_REPO_CONFIG,
  generateFoodPushScript,
  generateFoodStaticRepoFiles,
} from './staticRepoGenerator';

test('filterRestaurants filters by category and search text accurately', () => {
  const pizzaOnly = filterRestaurants(RESTAURANTS, 'Pizza', '');
  assert.equal(pizzaOnly.length, 1);
  assert.equal(pizzaOnly[0].name, 'Pizza Palace');

  const southDelhi = filterRestaurants(RESTAURANTS, 'All', 'South Delhi');
  assert.equal(southDelhi.length, 1);
  assert.equal(southDelhi[0].name, 'Sushi World');
});

test('filterMenuItems applies dietary, price, and chef special filters', () => {
  const cheapVeg = filterMenuItems(MENU_ITEMS, {
    category: 'All',
    searchQuery: '',
    vegOnly: true,
    under300Only: true,
    chefSpecialOnly: false,
  });
  assert.ok(cheapVeg.length > 0);
  for (const item of cheapVeg) {
    assert.equal(item.isVeg, true);
    assert.ok(item.price < 300);
  }
});

test('calculateCartTotals computes WELCOME30 discount and free delivery threshold', () => {
  const margherita = MENU_ITEMS.find((i) => i.id === 'margherita-classica')!;
  const tart = MENU_ITEMS.find((i) => i.id === 'belgian-lava-tart')!;

  const smallOrder = calculateCartTotals([{ item: margherita, quantity: 1 }], 'WELCOME30');
  assert.equal(smallOrder.subtotal, 349);
  assert.equal(smallOrder.discount, Math.round(349 * 0.3));
  assert.equal(smallOrder.deliveryFee, 39);
  assert.equal(smallOrder.freeDeliveryQualified, false);

  const largeOrder = calculateCartTotals(
    [
      { item: margherita, quantity: 1 },
      { item: tart, quantity: 1 },
    ],
    'WELCOME30'
  );
  assert.equal(largeOrder.subtotal, 568);
  assert.equal(largeOrder.freeDeliveryQualified, true);
  assert.equal(largeOrder.deliveryFee, 0);
});

test('generateFoodStaticRepoFiles satisfies all Web Dev I Lab Assignment 5 requirements', () => {
  const files = generateFoodStaticRepoFiles(DEFAULT_FOOD_REPO_CONFIG);
  const paths = files.map((f) => f.path);

  assert.ok(paths.includes('index.html'));
  assert.ok(paths.includes('style.css'));
  assert.ok(paths.includes('README.md'));
  assert.ok(paths.includes('images/hero-platter.svg'));
  assert.ok(paths.includes('images/pizza-palace.svg'));

  const html = files.find((f) => f.path === 'index.html')!.content;
  for (const tag of [
    '<header',
    '<nav',
    '<main',
    '<section',
    '<article',
    '<aside',
    '<footer',
    'Skip to main content',
    '<form',
  ]) {
    assert.ok(html.includes(tag), `Expected semantic element or pattern in index.html: ${tag}`);
  }

  const css = files.find((f) => f.path === 'style.css')!.content;
  assert.ok(css.includes(':root'));
  assert.ok(css.includes('display: flex'));
  assert.ok(css.includes('display: grid'));
  assert.ok(css.includes('@keyframes'));
  assert.ok(css.includes('transition: all 0.25s ease'));
  assert.ok(css.includes('@media (max-width: 768px)'));
  assert.ok(css.includes('@media (max-width: 480px)'));

  const script = generateFoodPushScript(DEFAULT_FOOD_REPO_CONFIG, files);
  assert.ok(script.includes('https://github.com/erby079/food-delivery-app-.git'));
  assert.equal((script.match(/base64 -d > "/g) ?? []).length, files.length);
});

test('all exported SVG assets are well-formed with no duplicate attributes on any tag', () => {
  const files = generateFoodStaticRepoFiles(DEFAULT_FOOD_REPO_CONFIG);
  const svgs = files.filter((f) => f.language === 'svg');
  assert.ok(svgs.length >= 7);

  for (const svgFile of svgs) {
    const tags = svgFile.content.match(/<[a-zA-Z][^>]*>/g) ?? [];
    for (const tag of tags) {
      const attrs = [...tag.matchAll(/\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)=/g)].map((m) => m[1]);
      const unique = new Set(attrs);
      assert.equal(
        attrs.length,
        unique.size,
        `Duplicate XML attribute found in ${svgFile.path} on tag: ${tag}`
      );
    }
  }
});

