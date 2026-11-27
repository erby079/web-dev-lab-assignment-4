import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FolderGit2,
  MapPin,
  Plus,
  Search,
  Star,
  Tag,
} from 'lucide-react';
import { FoodHeader } from './food/components/FoodHeader';
import { CartDrawer } from './food/components/CartDrawer';
import { GitHubExportModal } from './food/components/GitHubExportModal';
import {
  CATEGORIES,
  MENU_ITEMS,
  PROMO_OFFERS,
  RESTAURANTS,
  TESTIMONIALS,
  calculateCartTotals,
  filterMenuItems,
  filterRestaurants,
  type CartEntry,
  type FoodCategory,
  type MenuItem,
} from './food/foodData';
import { FOOD_SVG_ASSETS, svgToDataUri } from './food/foodSvgAssets';
import {
  DEFAULT_FOOD_REPO_CONFIG,
  type FoodRepoConfig,
} from './food/staticRepoGenerator';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [locationInput, setLocationInput] = useState<string>('');
  const [appliedQuery, setAppliedQuery] = useState<string>('');
  const [vegOnly, setVegOnly] = useState<boolean>(false);
  const [under300Only, setUnder300Only] = useState<boolean>(false);
  const [chefSpecialOnly, setChefSpecialOnly] = useState<boolean>(false);

  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [activePromoCode, setActivePromoCode] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [repoConfig, setRepoConfig] = useState<FoodRepoConfig>(
    DEFAULT_FOOD_REPO_CONFIG
  );

  // Delivery inquiry form state
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerAddress, setCustomerAddress] = useState<string>('');
  const [customerCuisine, setCustomerCuisine] = useState<string>('');
  const [customerNotes, setCustomerNotes] = useState<string>('');
  const [inquirySubmitted, setInquirySubmitted] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const filteredRestaurants = useMemo(
    () => filterRestaurants(RESTAURANTS, selectedCategory, appliedQuery),
    [selectedCategory, appliedQuery]
  );

  const filteredMenu = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: selectedCategory,
        searchQuery: appliedQuery,
        vegOnly,
        under300Only,
        chefSpecialOnly,
      }),
    [selectedCategory, appliedQuery, vegOnly, under300Only, chefSpecialOnly]
  );

  const cartTotals = useMemo(
    () => calculateCartTotals(cartEntries, activePromoCode),
    [cartEntries, activePromoCode]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(locationInput.trim());
    document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCartEntries((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setAddedToast(`Added ${item.name} to your bag`);
    setTimeout(() => setAddedToast(null), 2200);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartEntries((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleApplyPromoFromOffer = (code: string) => {
    setActivePromoCode(code);
    setAddedToast(`Promo code ${code} applied to your order`);
    setTimeout(() => setAddedToast(null), 2400);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setLocationInput('');
    setAppliedQuery('');
    setVegOnly(false);
    setUnder300Only(false);
    setChefSpecialOnly(false);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerAddress.trim()) {
      return;
    }
    setInquirySubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <FoodHeader
        cartCount={cartTotals.itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-medium shadow-lg"
        >
          {addedToast}
        </div>
      )}

      <main id="main-content" className="flex-1">
        {/* Hero Banner */}
        <section
          id="top"
          className="bg-[#FFF4F2] border-b border-zinc-200/80 py-10 sm:py-14"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-sm font-semibold text-[#E5483F]">
                  Fresh kitchens near you · Under 30 min delivery
                </p>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
                  Delicious food, delivered to you
                </h1>
                <p className="text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed">
                  Order from your favorite restaurants and get your meal delivered fast, fresh, and hot. Discover the best food in your city with Foodie!
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Order Now
                  </a>
                  <button
                    type="button"
                    onClick={() => setExportOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-800 bg-white hover:bg-zinc-50 border border-zinc-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FolderGit2 className="w-4 h-4 text-[#E5483F]" aria-hidden="true" />
                    <span>Export &amp; Push GitHub Repo</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-zinc-200/60 bg-zinc-900">
                  <img
                    src={svgToDataUri(FOOD_SVG_ASSETS['hero-platter'].svg)}
                    alt={FOOD_SVG_ASSETS['hero-platter'].alt}
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            {/* Full-width Search & Category Filter Bar */}
            <form
              onSubmit={handleSearchSubmit}
              aria-label="Search restaurants by location and category"
              className="bg-white border border-zinc-200 rounded-xl p-3 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
            >
              <div className="md:col-span-6 relative">
                <label htmlFor="hero-location" className="sr-only">
                  Enter your location or restaurant name
                </label>
                <MapPin
                  className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-location"
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="Enter your location or dish (e.g. Gurugram, Pizza, Sushi)"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                />
              </div>

              <div className="md:col-span-4">
                <label htmlFor="hero-category" className="sr-only">
                  Select food category
                </label>
                <select
                  id="hero-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as FoodCategory)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Search</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Browse by Category */}
        <section id="categories" className="py-14 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                Browse by Category
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Filter featured restaurants and signature dishes by cuisine.
              </p>
            </div>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-sm font-semibold text-[#E5483F] hover:underline self-start sm:self-auto cursor-pointer"
              >
                Show all categories
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat.id ? 'All' : cat.id))
                  }
                  aria-pressed={isSelected}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFF4F2] border-[#E5483F] shadow-xs'
                      : 'bg-white border-zinc-200 hover:border-zinc-400 hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    className={`block text-base font-bold ${
                      isSelected ? 'text-[#C93830]' : 'text-zinc-900'
                    }`}
                  >
                    {cat.label}
                  </span>
                  <span className="block text-xs text-zinc-500 mt-1">
                    {cat.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured Restaurants */}
        <section
          id="restaurants"
          className="py-14 bg-zinc-50 border-y border-zinc-200/80"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                  Featured Restaurants
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Showing <span className="font-semibold text-zinc-900 tabular-nums">{filteredRestaurants.length}</span> partner kitchens
                  {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                  {appliedQuery ? ` matching "${appliedQuery}"` : ''}
                </p>
              </div>
              {(selectedCategory !== 'All' || appliedQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-sm font-semibold text-[#E5483F] hover:underline self-start sm:self-auto cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredRestaurants.length === 0 ? (
              <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-3">
                <p className="text-base font-semibold text-zinc-900">
                  No restaurants matched your current filter
                </p>
                <p className="text-sm text-zinc-600">
                  Try clearing your location search or switching back to All Categories.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRestaurants.map((restaurant) => (
                  <article
                    key={restaurant.id}
                    className="bg-white border border-zinc-200 rounded-xl overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="aspect-[3/2] bg-zinc-100 overflow-hidden">
                      <img
                        src={svgToDataUri(FOOD_SVG_ASSETS[restaurant.imageKey].svg)}
                        alt={FOOD_SVG_ASSETS[restaurant.imageKey].alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-lg font-bold text-zinc-900">
                            {restaurant.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 tabular-nums shrink-0">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                            {restaurant.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500">
                          {restaurant.cuisines} · {restaurant.location}
                        </p>
                        <p className="text-sm text-zinc-600 pt-1">
                          {restaurant.featuredNote}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-600 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                          {restaurant.deliveryTime}
                        </span>
                        <span>₹{restaurant.priceForTwo} for two</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Popular Menu with Semantic Filter Sidebar */}
        <section id="menu" className="py-14 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
              Popular Menu Items
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Add freshly prepared dishes to your bag and apply promo offers at checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside
              aria-label="Menu dietary and price filters"
              className="lg:col-span-3 bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-zinc-900">Refine Menu</h3>
                {(vegOnly || under300Only || chefSpecialOnly || selectedCategory !== 'All') && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-semibold text-[#E5483F] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="space-y-3 text-sm">
                <label className="flex items-center gap-2.5 text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={(e) => setVegOnly(e.target.checked)}
                    className="rounded border-zinc-300 text-[#E5483F] focus:ring-[#E5483F]"
                  />
                  <span>Vegetarian only</span>
                </label>

                <label className="flex items-center gap-2.5 text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={under300Only}
                    onChange={(e) => setUnder300Only(e.target.checked)}
                    className="rounded border-zinc-300 text-[#E5483F] focus:ring-[#E5483F]"
                  />
                  <span>Under ₹300</span>
                </label>

                <label className="flex items-center gap-2.5 text-zinc-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chefSpecialOnly}
                    onChange={(e) => setChefSpecialOnly(e.target.checked)}
                    className="rounded border-zinc-300 text-[#E5483F] focus:ring-[#E5483F]"
                  />
                  <span>Chef specials</span>
                </label>
              </div>

              <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500 space-y-1">
                <p className="font-semibold text-zinc-700">Free delivery threshold</p>
                <p>Orders ₹499 and above qualify automatically for ₹0 delivery.</p>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {filteredMenu.length === 0 ? (
                <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-base font-semibold text-zinc-900">
                    No dishes match your active filters
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg cursor-pointer"
                  >
                    Show All Dishes
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredMenu.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                    >
                      <div>
                        <div className="aspect-[3/2] bg-zinc-100 overflow-hidden">
                          <img
                            src={svgToDataUri(FOOD_SVG_ASSETS[item.imageKey].svg)}
                            alt={`${item.name} from ${item.restaurantName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <p className="text-xs text-zinc-500">
                            {item.restaurantName} · {item.isVeg ? 'Veg' : 'Non-Veg'}
                            {item.isChefSpecial ? ' · Chef Special' : ''}
                          </p>
                          <h3 className="text-base font-bold text-zinc-900">
                            {item.name}
                          </h3>
                          <p className="text-xs text-zinc-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                        <span className="text-base font-bold font-mono tabular-nums text-zinc-900">
                          ₹{item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddToCart(item)}
                          aria-label={`Add ${item.name} to cart`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#E5483F] border border-[#E5483F]/40 hover:bg-[#E5483F] hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Promo Offers */}
        <section
          id="offers"
          className="py-14 bg-zinc-50 border-y border-zinc-200/80"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                Promo Offers
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Apply any offer below to automatically discount your active order bag.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PROMO_OFFERS.map((offer) => {
                const isApplied = activePromoCode === offer.code;
                return (
                  <article
                    key={offer.id}
                    className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#E5483F]">
                        <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{offer.code}</span>
                      </p>
                      <h3 className="text-base font-bold text-zinc-900">
                        {offer.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed">
                        {offer.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplyPromoFromOffer(offer.code)}
                      className={`self-start text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                        isApplied
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-zinc-100 text-zinc-800 hover:bg-[#E5483F] hover:text-white'
                      }`}
                    >
                      {isApplied ? `Applied ${offer.code}` : `Apply ${offer.code}`}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* What Our Customers Say */}
        <section id="testimonials" className="py-14 max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
              What Our Customers Say
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Trusted by everyday diners for warm food and reliable dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="bg-[#FFF4F2] border border-rose-200/70 rounded-xl p-6 text-center space-y-3"
              >
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full bg-[#E5483F] text-white font-bold text-sm flex items-center justify-center mx-auto"
                >
                  {t.initials}
                </div>
                <p
                  className="text-amber-600 text-sm tracking-widest"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  ★★★★★
                </p>
                <blockquote className="text-sm text-zinc-800 leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <p className="text-xs text-zinc-600 pt-1">
                  <strong className="text-zinc-900">{t.name}</strong> · {t.role}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Quick Delivery Order & Inquiry Form */}
        <section
          id="order-form"
          className="py-14 bg-zinc-50 border-t border-zinc-200/80"
        >
          <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
                Schedule a Delivery or Catering Inquiry
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Planning a group lunch or campus event? Send your order details and our partner kitchens will confirm within 15 minutes.
              </p>
            </div>

            {inquirySubmitted ? (
              <div
                role="status"
                className="bg-white border border-emerald-200 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Delivery inquiry received for {customerName}</span>
                </div>
                <p className="text-sm text-zinc-600">
                  We sent confirmation details to <strong>{customerEmail}</strong> for delivery to{' '}
                  <strong>{customerAddress}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquirySubmitted(false);
                    setCustomerName('');
                    setCustomerEmail('');
                    setCustomerAddress('');
                    setCustomerCuisine('');
                    setCustomerNotes('');
                  }}
                  className="text-sm font-semibold text-[#E5483F] hover:underline cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleInquirySubmit}
                className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="order-name" className="block text-xs font-semibold text-zinc-700">
                      Full Name
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Bablu Kumar"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="order-email" className="block text-xs font-semibold text-zinc-700">
                      Email Address
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="erby079@gmail.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="order-address" className="block text-xs font-semibold text-zinc-700">
                      Delivery Address
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Hostel / Street, Gurugram"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="order-cuisine" className="block text-xs font-semibold text-zinc-700">
                      Preferred Cuisine
                    </label>
                    <select
                      id="order-cuisine"
                      required
                      value={customerCuisine}
                      onChange={(e) => setCustomerCuisine(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                    >
                      <option value="">Select cuisine</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="order-notes" className="block text-xs font-semibold text-zinc-700">
                    Delivery Notes or Promo Code
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Spice preference, delivery time slot, or promo code (e.g. WELCOME30)"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5483F]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Delivery Request
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-300 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-zinc-800">
            <div>
              <span className="text-xl font-extrabold text-[#E5483F]">Foodie</span>
              <p className="text-xs text-zinc-400 mt-1">
                Web Dev I Lab Assignment 5 Capstone · {repoConfig.studentName} (Roll {repoConfig.rollNumber}, {repoConfig.university})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              <a href="#categories" className="hover:text-white transition-colors">
                Categories
              </a>
              <a href="#restaurants" className="hover:text-white transition-colors">
                Restaurants
              </a>
              <a href="#offers" className="hover:text-white transition-colors">
                Offers
              </a>
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="text-[#F87171] hover:text-white font-semibold transition-colors cursor-pointer"
              >
                GitHub Push Kit ({repoConfig.repoName})
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-zinc-500">
            <p>© 2026 Foodie · Built with semantic HTML5 &amp; responsive CSS.</p>
            <p className="font-mono">
              github.com/{repoConfig.githubUsername}/{repoConfig.repoName}
            </p>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={cartOpen}
        entries={cartEntries}
        totals={cartTotals}
        activePromoCode={activePromoCode}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={setActivePromoCode}
        onClearCart={() => setCartEntries([])}
      />

      <GitHubExportModal
        isOpen={exportOpen}
        config={repoConfig}
        onUpdateConfig={(patch) =>
          setRepoConfig((prev) => ({ ...prev, ...patch }))
        }
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
