import React from "react";
import { Await, useLoaderData } from "react-router";
import { getProducts } from "../../../api";
import { CartContext } from "../AppLayout";
import ProductCard, { type Product } from "./ProductCard";


export function loader() {
    // Fetch products and return them as a promise
    return { products: getProducts() };
}

export default function Products() {
  const { products } = useLoaderData<{ products: Promise<Product[]> }>();
  const { addToCart } = React.useContext(CartContext);

  function renderProducts(products: Product[]) {
    return products.map((product) => (
      <ProductCard key={product.id} product={product} addToCart={addToCart} />
    ));
  }

  return (
    <section className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:place-self-center">
      <React.Suspense fallback={<div className="col-span-full text-center">Chargement des produits...</div>}>
        <Await resolve={products}>{renderProducts}</Await>
      </React.Suspense>
    </section>
  );
}
