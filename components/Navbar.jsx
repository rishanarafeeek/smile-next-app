"use client";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        router.push(`/products?q=${searchQuery.trim()}`);
      } else if (searchQuery === "" && searchParams.get("q")) {
        router.push(`/products`);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, router, searchParams]);

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products..."
        className="w-full px-5 py-3 pl-12 pr-4 text-sm rounded-full bg-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all shadow-sm"
      />
      <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-500" />
    </div>
  );
}

export default function Navbar() {
  const { cart } = useCart();
  const cartItemsCount = cart.reduce((total, item) => total + (item.quantity || 0), 0);

  return (
    <nav className="bg-[#5C4033] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="text-3xl font-extrabold tracking-wide">
            SMILE<span className="text-amber-300">I</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-10">
            <Suspense fallback={<div className="h-12 w-full bg-brown-300 animate-pulse rounded-full" />}>
              <SearchBar />
            </Suspense>
          </div>

          {/* Right Menu */}
          <div className="flex items-center space-x-8 text-sm font-medium">

            <Link href="/" className="hover:text-amber-300 transition">
              Home
            </Link>

            <Link href="/products" className="hover:text-amber-300 transition">
              Products
            </Link>

            <Link href="/about" className="hover:text-amber-300 transition">
              About
            </Link>

            <Link href="/contact" className="hover:text-amber-300 transition">
              Contact
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative group">
              <div className="p-2 bg-[#6F4E37] hover:bg-amber-600 rounded-full transition">
                <ShoppingCart className="h-5 w-5" />
              </div>

              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#5C4033]">
                  {cartItemsCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}