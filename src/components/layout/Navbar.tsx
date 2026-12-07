"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Package, Search, ShoppingBag, User, X } from "lucide-react";
import {
  useStorefrontCart,
  useStorefrontUI,
} from "@/components/providers/ShopifyProviders";
import { shopifyConfig } from "@/lib/shopify/config";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalQuantity } = useStorefrontCart();
  const { openCart, openWishlist, wishlist, orders } = useStorefrontUI();
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search",
    );
  };

  return (
    <header className="navbar">
      <Link href="/" className="brand" aria-label="Jellymin home">
        <Image
          src="/logo.png"
          alt="Jellymin"
          width={140}
          height={48}
          priority
          className="brand-logo"
        />
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        <Link href="/" className={pathname === "/" ? "nav-active" : ""}>
          Shop All
        </Link>
        <Link
          href="/collections/boys"
          className={pathname === "/collections/boys" ? "nav-active" : ""}
        >
          Boys
        </Link>
        <Link
          href="/collections/girls"
          className={pathname === "/collections/girls" ? "nav-active" : ""}
        >
          Girls
        </Link>
        <Link href="/#ages">By Age</Link>
        <Link href="/#categories">Categories</Link>
      </nav>

      <div className="nav-actions">
        <form className="search-field-full" onSubmit={handleSubmit}>
          <Search size={15} className="search-lead-icon" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tees, hoodies..."
            aria-label="Search products"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          )}
        </form>

        <Link
          href="/orders"
          className="icon-action"
          aria-label="Your orders"
          title="Your Orders"
        >
          <Package size={20} />
          {orders.length > 0 && <small>{orders.length}</small>}
        </Link>

        {shopifyConfig.customerAccountUrl ? (
          <a
            href={shopifyConfig.customerAccountUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-action"
            aria-label="Your account"
            title="Shopify Customer Account"
          >
            <User size={20} />
          </a>
        ) : null}

        <Link
          href="/orders"
          className="icon-action"
          aria-label="Your orders"
          title="Your Orders"
        >
          <Package size={20} />
          {orders.length > 0 && <small>{orders.length}</small>}
        </Link>

        <button
          type="button"
          className="icon-action"
          onClick={openWishlist}
          aria-label="Open wishlist"
        >
          <Heart size={20} />
          <small>{wishlist.length}</small>
        </button>

        <button
          type="button"
          className="icon-action"
          onClick={openCart}
          aria-label="Open bag"
          data-testid="open-cart-button"
        >
          <ShoppingBag size={20} />
          <small>{totalQuantity}</small>
        </button>
      </div>
    </header>
  );
}
