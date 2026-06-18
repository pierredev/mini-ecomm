export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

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
