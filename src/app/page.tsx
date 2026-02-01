type Store = {
  id: string;
  name: string;
  location: string;
  sameDayCutoff: string;
  activeListings: number;
  specialty: string;
  rating: number;
};

type Listing = {
  id: string;
  name: string;
  price: number;
  sizeRange: string;
  color: string;
  deliveryWindow: string;
  store: string;
  tag: string;
};

type SellerProfile = {
  name: string;
  sellerType: "Casual Seller" | "Reseller";
  rating: number;
  reviews: number;
  badge: boolean;
};

type SecondHandListing = {
  id: string;
  name: string;
  price: number;
  size: string;
  condition: string;
  deliveryWindow: string;
  seller: SellerProfile;
};

type CheckoutItem = {
  id: string;
  name: string;
  condition: "New" | "Second-hand";
  sellerId: string;
  sellerName: string;
  deliveryWindow: string;
  deliveryFee: number;
  price: number;
};

type DeliveryGroup = {
  sellerId: string;
  sellerName: string;
  items: CheckoutItem[];
  totalFee: number;
  deliveryWindow: string;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const stores: Store[] = [
  {
    id: "store-northside",
    name: "Northside Wardrobe",
    location: "Midtown",
    sameDayCutoff: "2:30 PM",
    activeListings: 86,
    specialty: "Modern basics and workwear",
    rating: 4.8,
  },
  {
    id: "store-harbor",
    name: "Harbor Threads",
    location: "Waterfront",
    sameDayCutoff: "3:00 PM",
    activeListings: 63,
    specialty: "Linen, resort, and soft tailoring",
    rating: 4.7,
  },
  {
    id: "store-studio",
    name: "Studio 27",
    location: "Arts District",
    sameDayCutoff: "1:45 PM",
    activeListings: 52,
    specialty: "Statement pieces and capsule drops",
    rating: 4.9,
  },
  {
    id: "store-eastline",
    name: "Eastline Collective",
    location: "Old Town",
    sameDayCutoff: "4:15 PM",
    activeListings: 77,
    specialty: "Streetwear and outerwear",
    rating: 4.6,
  },
];

const firstHandDrops: Listing[] = [
  {
    id: "new-01",
    name: "Organic cotton crewneck",
    price: 36,
    sizeRange: "XS - XL",
    color: "Cloud",
    deliveryWindow: "Today 1-3 PM",
    store: "Northside Wardrobe",
    tag: "New arrival",
  },
  {
    id: "new-02",
    name: "Relaxed linen overshirt",
    price: 68,
    sizeRange: "S - XXL",
    color: "Sandstone",
    deliveryWindow: "Today 2-5 PM",
    store: "Harbor Threads",
    tag: "Same-day ready",
  },
  {
    id: "new-03",
    name: "Structured blazer dress",
    price: 128,
    sizeRange: "XS - L",
    color: "Midnight",
    deliveryWindow: "Today 4-7 PM",
    store: "Studio 27",
    tag: "Limited run",
  },
  {
    id: "new-04",
    name: "Lightweight utility parka",
    price: 94,
    sizeRange: "S - XL",
    color: "Moss",
    deliveryWindow: "Today 5-8 PM",
    store: "Eastline Collective",
    tag: "All-weather",
  },
];

const secondHandPicks: SecondHandListing[] = [
  {
    id: "used-01",
    name: "Vintage denim jacket",
    price: 54,
    size: "M",
    condition: "Gently worn",
    deliveryWindow: "Today 3-6 PM",
    seller: {
      name: "Mara K.",
      sellerType: "Casual Seller",
      rating: 4.8,
      reviews: 36,
      badge: false,
    },
  },
  {
    id: "used-02",
    name: "Streetwear fleece hoodie",
    price: 42,
    size: "L",
    condition: "Like new",
    deliveryWindow: "Today 2-4 PM",
    seller: {
      name: "ReLoop Resale",
      sellerType: "Reseller",
      rating: 4.9,
      reviews: 214,
      badge: true,
    },
  },
  {
    id: "used-03",
    name: "Silk wrap blouse",
    price: 48,
    size: "S",
    condition: "Excellent",
    deliveryWindow: "Today 6-9 PM",
    seller: {
      name: "Jade Park",
      sellerType: "Casual Seller",
      rating: 4.7,
      reviews: 19,
      badge: false,
    },
  },
  {
    id: "used-04",
    name: "Tailored wool trousers",
    price: 61,
    size: "M",
    condition: "Well kept",
    deliveryWindow: "Today 1-3 PM",
    seller: {
      name: "Second Spin Studio",
      sellerType: "Reseller",
      rating: 4.9,
      reviews: 188,
      badge: true,
    },
  },
];

const checkoutItems: CheckoutItem[] = [
  {
    id: "checkout-01",
    name: "Organic cotton crewneck",
    condition: "New",
    sellerId: "store-northside",
    sellerName: "Northside Wardrobe",
    deliveryWindow: "Today 1-3 PM",
    deliveryFee: 4.5,
    price: 36,
  },
  {
    id: "checkout-02",
    name: "Relaxed linen overshirt",
    condition: "New",
    sellerId: "store-harbor",
    sellerName: "Harbor Threads",
    deliveryWindow: "Today 2-5 PM",
    deliveryFee: 5.25,
    price: 68,
  },
  {
    id: "checkout-03",
    name: "Tailored wool trousers",
    condition: "Second-hand",
    sellerId: "seller-second-spin",
    sellerName: "Second Spin Studio",
    deliveryWindow: "Today 1-3 PM",
    deliveryFee: 4.75,
    price: 61,
  },
  {
    id: "checkout-04",
    name: "Lightweight utility parka",
    condition: "New",
    sellerId: "store-eastline",
    sellerName: "Eastline Collective",
    deliveryWindow: "Today 5-8 PM",
    deliveryFee: 5.5,
    price: 94,
  },
  {
    id: "checkout-05",
    name: "Crewneck lounge set",
    condition: "New",
    sellerId: "store-northside",
    sellerName: "Northside Wardrobe",
    deliveryWindow: "Today 1-3 PM",
    deliveryFee: 4.5,
    price: 72,
  },
];

export default function Home() {
  const deliveryGroups = Object.values(
    checkoutItems.reduce<Record<string, DeliveryGroup>>((acc, item) => {
      if (!acc[item.sellerId]) {
        acc[item.sellerId] = {
          sellerId: item.sellerId,
          sellerName: item.sellerName,
          items: [],
          totalFee: 0,
          deliveryWindow: item.deliveryWindow,
        };
      }
      acc[item.sellerId].items.push(item);
      acc[item.sellerId].totalFee += item.deliveryFee;
      return acc;
    }, {}),
  );

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.price, 0);
  const deliveryTotal = checkoutItems.reduce(
    (sum, item) => sum + item.deliveryFee,
    0,
  );
  const grandTotal = subtotal + deliveryTotal;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Clothe City Catalog
            </p>
            <h1 className="text-2xl font-semibold text-slate-900">
              Same-day delivery for every closet
            </h1>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">
              First-hand
            </span>
            <span className="rounded-full border border-slate-200 px-3 py-1 text-slate-600">
              Second-hand
            </span>
            <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              Start a checkout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-10">
        <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                All clothes, available today
              </p>
              <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
                First-hand drops and second-hand gems, delivered on the same day.
              </h2>
              <p className="text-base text-slate-600">
                Stores post their latest pieces hourly while verified sellers list
                curated second-hand looks. Every item on the page has a same-day
                delivery window.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Items ready today", value: "180+" },
                { label: "Stores posting", value: "24" },
                { label: "Second-hand sellers", value: "112" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <p className="text-lg font-semibold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Delivery rules
              </p>
              <h3 className="text-xl font-semibold text-slate-900">
                Delivery per item, bundle by seller
              </h3>
              <p className="text-sm text-slate-600">
                Each item keeps its own delivery fee and tracking. When multiple
                items come from the same seller, the courier bundles them into one
                route so they arrive together.
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  title: "Same-day coverage",
                  detail: "Every listing shows its delivery window today.",
                },
                {
                  title: "Seller reviews",
                  detail: "Second-hand listings include seller ratings.",
                },
                {
                  title: "Store updates",
                  detail: "Stores post real-time inventory with cutoffs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Stores posting now
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Fresh uploads from local stores
              </h2>
            </div>
            <button className="text-sm font-semibold text-slate-600">
              View all stores
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stores.map((store) => (
              <article
                key={store.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{store.location}</span>
                    <span>{store.rating.toFixed(1)} rating</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {store.name}
                  </h3>
                  <p className="text-sm text-slate-600">{store.specialty}</p>
                </div>
                <div className="mt-4 space-y-2 text-xs text-slate-500">
                  <div className="flex items-center justify-between">
                    <span>Active listings</span>
                    <span className="font-semibold text-slate-900">
                      {store.activeListings}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Same-day cutoff</span>
                    <span className="font-semibold text-slate-900">
                      {store.sameDayCutoff}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                First-hand arrivals
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Brand new pieces, ready today
              </h2>
            </div>
            <div className="space-y-4">
              {firstHandDrops.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-slate-600">{item.store}</p>
                    </div>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                      {item.tag}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                    <span>Sizes {item.sizeRange}</span>
                    <span>Color {item.color}</span>
                    <span>{item.deliveryWindow}</span>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">
                    {formatCurrency(item.price)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Second-hand with reviews
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Verified sellers and reseller badges
              </h2>
            </div>
            <div className="space-y-4">
              {secondHandPicks.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {item.condition} · Size {item.size}
                      </p>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">
                      {formatCurrency(item.price)}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="rounded-full border border-slate-200 px-2 py-1">
                      {item.seller.sellerType}
                    </span>
                    {item.seller.badge ? (
                      <span className="rounded-full bg-slate-900 px-2 py-1 text-white">
                        Reseller badge
                      </span>
                    ) : null}
                    <span>{item.seller.name}</span>
                    <span>Rating {item.seller.rating.toFixed(1)}</span>
                    <span>{item.seller.reviews} reviews</span>
                    <span>{item.deliveryWindow}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Checkout preview
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Delivery is calculated per item
              </h2>
              <p className="text-sm text-slate-600">
                Items from the same seller can still bundle into one courier route.
              </p>
            </div>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
              Continue to checkout
            </button>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              {checkoutItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {item.sellerName} · {item.condition}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-semibold text-slate-900">
                        {formatCurrency(item.price)}
                      </p>
                      <p className="text-xs text-slate-500">
                        Delivery {formatCurrency(item.deliveryFee)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    {item.deliveryWindow} · Per-item tracking
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-slate-900">
                  Delivery bundles by seller
                </h3>
                <p className="text-xs text-slate-500">
                  Bundles keep item-level fees but share the route.
                </p>
              </div>
              <div className="space-y-3">
                {deliveryGroups.map((group) => (
                  <div
                    key={group.sellerId}
                    className="rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                          {group.sellerName}
                        </p>
                        <p className="text-sm text-slate-600">
                          {group.items.length} item
                          {group.items.length > 1 ? "s" : ""} ·{" "}
                          {group.items.length > 1
                            ? "Bundled courier"
                            : "Single courier"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {group.deliveryWindow}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {formatCurrency(group.totalFee)}
                      </p>
                    </div>
                    <ul className="mt-3 space-y-1 text-xs text-slate-500">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          {item.name} · {formatCurrency(item.deliveryFee)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-4 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Items subtotal</span>
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-slate-600">
                  <span>Delivery total</span>
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(deliveryTotal)}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-base font-semibold text-slate-900">
                  <span>Total due today</span>
                  <span>{formatCurrency(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
