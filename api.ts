import type { Product } from "~/components/Products/ProductCard";

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(() => resolve(), ms))
}

export async function getProducts(): Promise<Product[]> {
  //await sleep(3000); // Simulate delay
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const products = await response.json();
  return products;
}
