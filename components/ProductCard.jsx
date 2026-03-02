"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-[#FAF3E0] border border-[#E0C3A3] rounded-xl p-5 shadow-md hover:shadow-xl transition duration-300 flex flex-col">

      {/* Product Image */}
      <div className="relative h-48 w-full bg-white rounded-lg overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-4"
        />
      </div>

      {/* Title */}
      <h3 className="mt-4 font-semibold text-[#5C4033] line-clamp-1 text-lg">
        {product.title}
      </h3>

      {/* Price */}
      <p className="text-xl font-bold mt-2 text-[#6F4E37]">
        ${product.price}
      </p>

      {/* Buttons */}
      <div className="mt-auto flex gap-3 pt-4">

        {/* View Details Button */}
        <Link
          href={`/products/${product.id}`}
          className="flex-1 bg-[#6F4E37] text-white text-center py-2 rounded-lg hover:bg-[#5C4033] transition font-medium"
        >
          Details
        </Link>

        {/* Add To Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition font-medium"
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
}