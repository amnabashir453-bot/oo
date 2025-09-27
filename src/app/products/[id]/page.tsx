"use client";
import React from "react";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params; // URL se id le rahe hain
  const { addToCart } = useCart();

  // id ko number banake product dhoondo
  const product: Product | undefined = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <p className="text-center text-red-500">Product not found!</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
      <p className="text-slate-600 mb-4">{product.description}</p>
      <p className="text-xl font-semibold text-sky-600 mb-4">
        ${product.price}
      </p>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </div>
  );
}