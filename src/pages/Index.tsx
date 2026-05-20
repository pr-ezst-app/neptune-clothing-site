import { useState } from "react";
import Icon from "@/components/ui/icon";

const PRODUCTS = [
  {
    id: 1,
    name: "Linen Oversized Shirt",
    price: 148,
    image: "https://cdn.ezst.app/projects/231e1b19-f5db-4647-af3a-96bbe04d6565/files/8341ddca-2503-46ea-b69f-aa5fbb549fce.jpg",
    tag: "Bestseller",
    rating: 4.9,
    reviewCount: 34,
    reviews: [
      { name: "Maya L.", rating: 5, text: "The quality is unlike anything I've bought in stores. Feels incredible against the skin.", date: "Apr 2026" },
      { name: "Cara B.", rating: 5, text: "I get compliments every single time I wear this. Beautifully made.", date: "Mar 2026" },
      { name: "Jess T.", rating: 4, text: "Stunning piece. Runs slightly large but I love the oversized look.", date: "Feb 2026" },
    ],
  },
  {
    id: 2,
    name: "Wool Tapered Trousers",
    price: 195,
    image: "https://cdn.ezst.app/projects/231e1b19-f5db-4647-af3a-96bbe04d6565/files/a027d44e-1542-421a-80bd-d52f52683fba.jpg",
    tag: "New",
    rating: 4.7,
    reviewCount: 18,
    reviews: [
      { name: "Sophie R.", rating: 5, text: "The fit is perfect — structured yet comfortable. I wear these to everything.", date: "May 2026" },
      { name: "Anna K.", rating: 4, text: "Exceptional craftsmanship. The wool is heavyweight in the best way.", date: "Apr 2026" },
    ],
  },
  {
    id: 3,
    name: "Cotton Everyday Tote",
    price: 68,
    image: "https://cdn.ezst.app/projects/231e1b19-f5db-4647-af3a-96bbe04d6565/files/42a50c14-c95b-48bb-8a90-25480ba75147.jpg",
    tag: null,
    rating: 4.8,
    reviewCount: 52,
    reviews: [
      { name: "Lily W.", rating: 5, text: "I use this bag every single day. The stitching is solid and it just gets better.", date: "May 2026" },
      { name: "Priya M.", rating: 5, text: "Love the simplicity. Perfect size for everything I need.", date: "Apr 2026" },
      { name: "Diane F.", rating: 4, text: "Really solid quality. The handles are very comfortable.", date: "Mar 2026" },
    ],
  },
  {
    id: 4,
    name: "Sage Knit Cardigan",
    price: 220,
    image: "https://cdn.ezst.app/projects/231e1b19-f5db-4647-af3a-96bbe04d6565/files/800af8c9-5291-4c09-9fce-544bac0f8e2a.jpg",
    tag: "Limited",
    rating: 5.0,
    reviewCount: 11,
    reviews: [
      { name: "Claire D.", rating: 5, text: "This cardigan is a work of art. The color and texture are beyond anything I expected.", date: "May 2026" },
      { name: "Mia O.", rating: 5, text: "Hand-knit perfection. I'll treasure this for years.", date: "Apr 2026" },
    ],
  },
];

function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="text-foreground">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function ProductCard({ product, onClick }: { product: typeof PRODUCTS[0]; onClick: () => void }) {
  return (
    <div className="group cursor-pointer animate-fade-in" onClick={onClick}>
      <div className="relative overflow-hidden bg-secondary aspect-[3/4] mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-4 left-4 text-[10px] tracking-[0.15em] uppercase font-body font-medium bg-background px-2.5 py-1">
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between mb-1.5">
        <h3 className="font-display text-xl font-light leading-tight">{product.name}</h3>
        <span className="font-body text-sm font-medium mt-1 ml-4 shrink-0">${product.price}</span>
      </div>
      <div className="flex items-center gap-2">
        <StarRow rating={product.rating} size={12} />
        <span className="font-body text-xs text-muted-foreground">{product.rating.toFixed(1)} ({product.reviewCount})</span>
      </div>
    </div>
  );
}

function ReviewModal({ product, onClose }: { product: typeof PRODUCTS[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" />
      <div
        className="relative bg-background w-full sm:max-w-xl max-h-[85vh] overflow-y-auto p-8 sm:p-12 border border-border animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
          onClick={onClose}
        >
          <Icon name="X" size={18} />
        </button>

        <div className="flex gap-6 mb-8 pb-8 border-b border-border">
          <img src={product.image} alt={product.name} className="w-20 h-24 object-cover shrink-0" />
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-2xl font-light mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-1">
              <StarRow rating={product.rating} size={14} />
              <span className="font-body text-sm font-medium">{product.rating.toFixed(1)}</span>
            </div>
            <span className="font-body text-xs text-muted-foreground">{product.reviewCount} reviews</span>
          </div>
        </div>

        <div className="space-y-6">
          {product.reviews.map((r, i) => (
            <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                    <span className="font-body text-xs font-medium">{r.name[0]}</span>
                  </div>
                  <span className="font-body text-sm font-medium">{r.name}</span>
                </div>
                <span className="font-body text-xs text-muted-foreground">{r.date}</span>
              </div>
              <div className="mb-2 ml-10">
                <StarRow rating={r.rating} size={12} />
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed ml-10">{r.text}</p>
            </div>
          ))}
        </div>

        <button className="mt-8 w-full bg-foreground text-background font-body text-sm tracking-[0.1em] uppercase py-4 hover:bg-foreground/80 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function Index() {
  const [page, setPage] = useState<"home" | "shop">("home");
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => setPage("home")}
            className="font-display text-xl font-light tracking-widest uppercase"
          >
            Neptune Co.
          </button>
          <div className="flex items-center gap-8">
            <button
              onClick={() => setPage("home")}
              className={`font-body text-xs tracking-[0.12em] uppercase transition-colors ${page === "home" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Home
            </button>
            <button
              onClick={() => setPage("shop")}
              className={`font-body text-xs tracking-[0.12em] uppercase transition-colors ${page === "shop" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Shop
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="ShoppingBag" size={18} />
            </button>
          </div>
        </div>
      </nav>

      {page === "home" && (
        <main>
          {/* Hero */}
          <section className="pt-16 min-h-screen flex flex-col">
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
              <div className="flex flex-col justify-center px-8 lg:px-20 py-24 lg:py-32">
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-8 animate-fade-in">
                  Handmade in small batches
                </p>
                <h1 className="font-display text-6xl lg:text-8xl font-light leading-[0.9] mb-10 animate-fade-in [animation-delay:0.15s]">
                  Clothing<br />
                  <em>made with</em><br />
                  intention
                </h1>
                <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs mb-12 animate-fade-in [animation-delay:0.3s]">
                  Each piece is cut, sewn, and finished by hand. No factories. No shortcuts. Just honest, lasting work.
                </p>
                <div className="flex gap-4 animate-fade-in [animation-delay:0.45s]">
                  <button
                    onClick={() => setPage("shop")}
                    className="bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase px-8 py-4 hover:bg-foreground/80 transition-colors"
                  >
                    Shop Now
                  </button>
                  <button className="border border-border font-body text-xs tracking-[0.15em] uppercase px-8 py-4 hover:bg-secondary transition-colors">
                    Our Story
                  </button>
                </div>
              </div>
              <div className="relative bg-secondary overflow-hidden min-h-[60vh] lg:min-h-0">
                <img
                  src={PRODUCTS[0].image}
                  alt="Featured piece"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-8 right-8 bg-background/90 backdrop-blur-sm p-4 max-w-[180px]">
                  <p className="font-display text-lg font-light mb-1">Linen Shirt</p>
                  <p className="font-body text-xs text-muted-foreground">$148 — in stock</p>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="py-24 px-8 border-t border-border">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
              {[
                { icon: "Scissors", title: "Made by hand", desc: "Every stitch placed with care. No shortcuts, ever." },
                { icon: "Leaf", title: "Slow fashion", desc: "Limited runs mean less waste and more meaning in each piece." },
                { icon: "Heart", title: "Built to last", desc: "Designed to be worn for years, then passed on." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="bg-background p-10 lg:p-16 text-center">
                  <div className="inline-flex items-center justify-center mb-6">
                    <Icon name={icon as "Scissors"} size={22} className="text-muted-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-light mb-3">{title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured */}
          <section className="py-24 px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-end justify-between mb-14">
                <div>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Selected pieces</p>
                  <h2 className="font-display text-5xl font-light">Shop the collection</h2>
                </div>
                <button
                  onClick={() => setPage("shop")}
                  className="hidden md:flex items-center gap-2 font-body text-xs tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  View all <Icon name="ArrowRight" size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {PRODUCTS.map((p) => (
                  <ProductCard key={p.id} product={p} onClick={() => setSelectedProduct(p)} />
                ))}
              </div>
            </div>
          </section>

          {/* Quote */}
          <section className="py-32 px-8 border-t border-border text-center">
            <div className="max-w-2xl mx-auto">
              <p className="font-display text-4xl lg:text-5xl font-light italic leading-snug mb-8 text-foreground/80">
                "I started Neptune Co. because I couldn't find clothes that felt like they were truly made for keeps."
              </p>
              <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground">— The Maker</p>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-border py-12 px-8">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="font-display text-lg font-light tracking-widest uppercase">Neptune Co.</span>
              <p className="font-body text-xs text-muted-foreground">© 2026 Neptune Co. — All rights reserved</p>
              <div className="flex gap-6">
                {["Instagram", "Pinterest"].map((s) => (
                  <a key={s} href="#" className="font-body text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors">{s}</a>
                ))}
              </div>
            </div>
          </footer>
        </main>
      )}

      {page === "shop" && (
        <main className="pt-16">
          <div className="max-w-6xl mx-auto px-8 py-16">
            <div className="mb-14">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">Everything</p>
              <h1 className="font-display text-6xl font-light">The Collection</h1>
            </div>

            <div className="flex items-center gap-3 mb-12 pb-8 border-b border-border overflow-x-auto">
              {["All", "Tops", "Bottoms", "Accessories"].map((cat) => (
                <button
                  key={cat}
                  className={`font-body text-xs tracking-[0.12em] uppercase whitespace-nowrap px-4 py-2 border transition-colors ${
                    cat === "All" ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {PRODUCTS.map((p, i) => (
                <div key={p.id} style={{ animationDelay: `${i * 0.1}s` }}>
                  <ProductCard product={p} onClick={() => setSelectedProduct(p)} />
                </div>
              ))}
            </div>

            <div className="mt-24 pt-16 border-t border-border">
              <h2 className="font-display text-4xl font-light text-center mb-16">What our customers say</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: "Sophie R.", rating: 5, text: "I've never owned anything this well-made from a small brand. Neptune Co. changed how I think about buying clothes.", product: "Wool Trousers", date: "May 2026" },
                  { name: "Maya L.", rating: 5, text: "The linen shirt is now the thing I reach for every single day. It's gotten even better after washing.", product: "Linen Shirt", date: "Apr 2026" },
                  { name: "Claire D.", rating: 5, text: "My sage cardigan arrived beautifully packaged. Every detail — inside and out — is thoughtful.", product: "Sage Cardigan", date: "May 2026" },
                ].map((r, i) => (
                  <div key={i} className="p-8 border border-border">
                    <StarRow rating={r.rating} size={13} />
                    <p className="font-display text-lg font-light italic leading-relaxed mt-4 mb-5">"{r.text}"</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-body text-sm font-medium">{r.name}</p>
                        <p className="font-body text-xs text-muted-foreground">{r.product}</p>
                      </div>
                      <span className="font-body text-xs text-muted-foreground">{r.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <footer className="border-t border-border py-12 px-8 mt-16">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="font-display text-lg font-light tracking-widest uppercase">Neptune Co.</span>
              <p className="font-body text-xs text-muted-foreground">© 2026 Neptune Co. — All rights reserved</p>
              <div className="flex gap-6">
                {["Instagram", "Pinterest"].map((s) => (
                  <a key={s} href="#" className="font-body text-xs tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors">{s}</a>
                ))}
              </div>
            </div>
          </footer>
        </main>
      )}

      {selectedProduct && (
        <ReviewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
