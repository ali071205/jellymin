"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Home, Search, ShoppingBag, Store } from "lucide-react";
import { motion } from "motion/react";
import {
  useStorefrontCart,
  useStorefrontUI,
} from "@/components/providers/ShopifyProviders";

export function MobileBottomNav() {
  const router = useRouter();
  const { totalQuantity } = useStorefrontCart();
  const { openCart, openWishlist, wishlist } = useStorefrontUI();
  const [mobileTab, setMobileTab] = useState("home");

  const items = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      badge: 0,
      onClick: () => {
        setMobileTab("home");
        router.push("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
    {
      id: "shop",
      label: "Shop",
      icon: Store,
      badge: 0,
      onClick: () => {
        setMobileTab("shop");
        router.push("/#products");
      },
    },
    {
      id: "search",
      label: "Search",
      icon: Search,
      badge: 0,
      onClick: () => {
        setMobileTab("search");
        router.push("/search");
      },
    },
    {
      id: "wishlist",
      label: "Wishlist",
      icon: Heart,
      badge: wishlist.length,
      onClick: () => {
        setMobileTab("wishlist");
        openWishlist();
      },
    },
    {
      id: "bag",
      label: "Bag",
      icon: ShoppingBag,
      badge: totalQuantity,
      onClick: () => {
        setMobileTab("bag");
        openCart();
      },
    },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile bottom navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = mobileTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={isActive ? "active" : ""}
            onClick={item.onClick}
          >
            {isActive && (
              <motion.span
                layoutId="mobileNavPill"
                className="mobile-nav-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="mobile-nav-icon-wrap">
              <Icon size={16} strokeWidth={2} />
              {item.badge > 0 && <em>{item.badge}</em>}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
