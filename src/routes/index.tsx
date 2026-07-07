import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import rainbow from "@/assets/rainbow.asset.json";
import strawberry from "@/assets/strawberry.asset.json";
import sunflower from "@/assets/sunflower.asset.json";
import cherry from "@/assets/cherry.asset.json";
import football from "@/assets/football.asset.json";
import flower from "@/assets/flower.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loopy Petals — Handmade Pipe Cleaner Charms & Bouquets" },
      {
        name: "description",
        content:
          "Handcrafted pipe cleaner keychains, bouquets, and gift boxes. Colorful, joyful, made with love in India. Free shipping over ₹499.",
      },
      { property: "og:title", content: "Loopy Petals — Handmade Charms & Bouquets" },
      { property: "og:description", content: "Handcrafted pipe cleaner keychains & bouquets. Free shipping over ₹499." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

type Product = {
  name: string;
  price: number;
  original: number;
  img: string;
  rating: number;
  reviews: number;
  badge?: string;
  tag: string;
  stock: number;
};

const products: Product[] = [
  { name: "Rainbow Cloud Charm", price: 99, original: 149, img: rainbow.url, rating: 4.9, reviews: 124, badge: "Bestseller", tag: "Fantasy", stock: 8 },
  { name: "Sunflower Charm", price: 89, original: 139, img: sunflower.url, rating: 4.9, reviews: 96, badge: "New", tag: "Flowers", stock: 12 },
  { name: "Strawberry Charm", price: 89, original: 129, img: strawberry.url, rating: 4.8, reviews: 71, tag: "Fruits", stock: 6 },
  { name: "Cherry Bow Charm", price: 89, original: 129, img: cherry.url, rating: 4.9, reviews: 88, badge: "Loved", tag: "Fruits", stock: 10 },
  { name: "Football Charm", price: 99, original: 149, img: football.url, rating: 4.7, reviews: 42, tag: "Sports", stock: 15 },
  { name: "Rose Bloom Charm", price: 129, original: 199, img: flower.url, rating: 5.0, reviews: 58, badge: "Premium", tag: "Flowers", stock: 4 },
];

const collections = [
  { name: "Flowers", emoji: "🌸", tint: "from-blush to-cream" },
  { name: "Fruits", emoji: "🍓", tint: "from-coral/40 to-cream" },
  { name: "Fantasy", emoji: "🌈", tint: "from-lavender to-sky" },
  { name: "Animals", emoji: "🐼", tint: "from-mint to-cream" },
  { name: "Gift Boxes", emoji: "🎁", tint: "from-gold/30 to-blush" },
  { name: "Bouquets", emoji: "💐", tint: "from-lavender to-blush" },
];

const perks = [
  { icon: "🧡", title: "Handmade with love", body: "Every piece coiled by hand in our tiny studio." },
  { icon: "🌱", title: "Eco-friendly materials", body: "Soft, lightweight & long-lasting pipe cleaners." },
  { icon: "🎀", title: "Free gift wrap", body: "Every order arrives ribbon-tied and ready to gift." },
  { icon: "🚚", title: "Free shipping ₹499+", body: "Fast dispatch across India within 48 hours." },
];

const reviews = [
  { name: "Ananya S.", text: "The sunflower keychain is even cuter in person. Packaging felt like unwrapping a gift 💛", rating: 5 },
  { name: "Riya K.", text: "Ordered the rainbow one for my sister — she cried happy tears. Worth every rupee!", rating: 5 },
  { name: "Meher P.", text: "Custom bouquet for my mom's birthday. So detailed and thoughtful. Coming back for more.", rating: 5 },
];

function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <Collections />
      <ProductGrid />
      <Perks />
      <Reviews />
      <Newsletter />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 shadow-soft">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral to-gold text-lg">🌸</span>
          <span className="font-display text-xl font-semibold tracking-tight">Loopy Petals</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#shop" className="hover:text-foreground">Shop</a>
          <a href="#collections" className="hover:text-foreground">Collections</a>
          <a href="#custom" className="hover:text-foreground">Custom</a>
          <a href="#about" className="hover:text-foreground">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden rounded-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">♡</button>
          <button className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:opacity-90">
            Cart · 0
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="animate-rise">
          <span className="chip">✨ Launch week · up to 33% off</span>
          <h1 className="mt-5 text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl">
            Handmade charms that <em className="not-italic bg-gradient-to-r from-coral via-primary to-lavender bg-clip-text text-transparent">brighten</em> everyday moments.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Colorful pipe-cleaner keychains, mini bouquets and gift boxes — coiled by hand, packed with joy, and made to be gifted.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-soft transition hover:-translate-y-0.5">
              Shop the collection
            </a>
            <a href="#custom" className="rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-background">
              Custom order →
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div><span className="font-display text-2xl text-foreground">4.9★</span> · 480+ reviews</div>
            <div className="h-8 w-px bg-border" />
            <div><span className="font-display text-2xl text-foreground">2.4k</span> · happy gifters</div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 top-6 h-40 w-40 rounded-full bg-lavender/60 blur-3xl" />
          <div className="absolute -right-6 bottom-0 h-48 w-48 rounded-full bg-blush/70 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <img src={rainbow.url} alt="Rainbow charm" className="animate-float col-span-2 aspect-[4/3] w-full rounded-3xl object-cover shadow-glow" />
            <img src={sunflower.url} alt="Sunflower charm" className="aspect-square w-full rounded-3xl object-cover shadow-soft" style={{ animationDelay: "1s" }} />
            <img src={cherry.url} alt="Cherry charm" className="animate-float aspect-square w-full rounded-3xl object-cover shadow-soft" style={{ animationDelay: "2s" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Handmade in India", "Free shipping ₹499+", "Gift wrap included", "Buy 3 save 10%", "Custom orders open", "Eco-friendly materials"];
  return (
    <div className="border-y border-border/60 bg-background/40 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-4 text-sm text-muted-foreground">
        {items.map((i) => (
          <span key={i} className="flex items-center gap-2"><span className="text-coral">✦</span>{i}</span>
        ))}
      </div>
    </div>
  );
}

function Collections() {
  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-20">
      <div className="flex items-end justify-between">
        <div>
          <span className="chip">Shop by mood</span>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Featured collections</h2>
        </div>
        <a href="#shop" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground md:inline">View all →</a>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {collections.map((c) => (
          <a key={c.name} href="#shop" className={`group relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${c.tint} p-5 transition hover:-translate-y-1 hover:shadow-soft`}>
            <span className="text-4xl transition-transform group-hover:scale-125">{c.emoji}</span>
            <div className="absolute bottom-4 left-5 right-5">
              <p className="font-display text-xl font-semibold">{c.name}</p>
              <p className="text-xs text-muted-foreground">Shop now →</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ProductGrid() {
  const [wish, setWish] = useState<Record<string, boolean>>({});
  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex items-end justify-between">
        <div>
          <span className="chip">Bestsellers</span>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Loved by 2,400+ gifters</h2>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const off = Math.round(((p.original - p.price) / p.original) * 100);
          const liked = wish[p.name];
          return (
            <article key={p.name} className="group glass overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:shadow-glow">
              <div className="relative aspect-square overflow-hidden bg-cream">
                <img src={p.img} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                  {p.badge && <span className="chip !bg-foreground !text-background">{p.badge}</span>}
                  <span className="chip !bg-coral !text-white">-{off}%</span>
                </div>
                <button
                  onClick={() => setWish((w) => ({ ...w, [p.name]: !w[p.name] }))}
                  className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-background/80 text-lg backdrop-blur transition hover:scale-110"
                  aria-label="wishlist"
                >
                  {liked ? "❤️" : "🤍"}
                </button>
                <button className="absolute inset-x-3 bottom-3 translate-y-4 rounded-full bg-foreground py-2.5 text-sm font-semibold text-background opacity-0 shadow-soft transition group-hover:translate-y-0 group-hover:opacity-100">
                  Add to cart
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{p.tag}</span>
                  <span>⭐ {p.rating} · {p.reviews}</span>
                </div>
                <h3 className="mt-1.5 font-display text-xl font-semibold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold">₹{p.price}</span>
                  <span className="text-sm text-muted-foreground line-through">₹{p.original}</span>
                  <span className="ml-auto text-xs text-coral">Only {p.stock} left</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Perks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="glass rounded-[2.5rem] p-8 md:p-14">
        <div className="grid gap-8 md:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title}>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blush text-2xl">{p.icon}</div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20">
      <div className="text-center">
        <span className="chip">Kind words</span>
        <h2 className="mt-3 text-4xl font-semibold md:text-5xl">From our little community 💌</h2>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <div key={r.name} className="glass rounded-3xl p-6">
            <div className="text-gold">{"★".repeat(r.rating)}</div>
            <p className="mt-3 text-foreground/90">"{r.text}"</p>
            <p className="mt-4 text-sm font-medium text-muted-foreground">— {r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section id="custom" className="mx-auto max-w-7xl px-4 pb-20">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush via-lavender to-mint p-10 md:p-16">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-cream/60 blur-3xl" />
        <div className="relative max-w-xl">
          <span className="chip !bg-white/70">Join the studio</span>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Get 10% off your first order.</h2>
          <p className="mt-3 text-foreground/70">New drops, custom-order openings and behind-the-scenes coils. No spam — pinky promise.</p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 rounded-full border border-white/60 bg-white/80 px-5 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-foreground/20" />
            <button className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90">Send me the code</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/40 py-12 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral to-gold">🌸</span>
            <span className="font-display text-xl font-semibold">Loopy Petals</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">Handmade pipe-cleaner charms, bouquets & gifts from our little studio to your keyring.</p>
        </div>
        {[
          { h: "Shop", l: ["Bestsellers", "Bouquets", "Gift boxes", "Custom orders"] },
          { h: "Help", l: ["Shipping", "Returns", "FAQ", "Contact"] },
          { h: "Follow", l: ["Instagram", "Pinterest", "YouTube", "WhatsApp"] },
        ].map((c) => (
          <div key={c.h}>
            <p className="font-display text-sm font-semibold uppercase tracking-widest">{c.h}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.l.map((i) => <li key={i}><a href="#" className="hover:text-foreground">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Loopy Petals · Handmade in India with love</p>
    </footer>
  );
}
