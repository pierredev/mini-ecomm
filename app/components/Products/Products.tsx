import React from "react";
import { Await, useLoaderData, useSearchParams } from "react-router";
import { getProducts } from "../../../api";
import ProductCard, { type Product } from "./ProductCard";
import useCart from "~/hooks/useCart";


export async function loader() {
    // Fetch products and return them as a promise
    return { products: getProducts() };
}

export default function Products() {
  const { products } = useLoaderData<{ products: Promise<Product[]> }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const typeFilter = searchParams.get("type"); // Get the type filter from the URL query parameters

  // custom hook to manage cart state
  const { addToCart } = useCart();

  function handleTypeFilterChange(key: string, value: string | null) {
    setSearchParams((prevParams) => {
      const newParams = new URLSearchParams(prevParams);
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
      return newParams;
    });
  }

  function renderProducts(products: Product[]) {
    const displayedProducts = typeFilter
      ? products.filter((product) => product.category === typeFilter)
      : products;

    const productComponents = displayedProducts.map((product) => (
      <ProductCard key={product.id} product={product} search={`?${searchParams.toString()}`} addToCart={addToCart} />
    ));

    return (
      <>
        <div className="col-span-full grid sm:grid-cols-5 gap-2 md:gap-4 lg:gap-6">
          <button 
            className={`rounded-full text-center p-2 transition-shadow duration-200 hover:cursor-pointer hover:shadow-lg ${typeFilter === "men's clothing" ? "bg-orange-500 text-white hover:shadow-orange-500/50" : "bg-gray-200 text-black"}`} 
            onClick={() => handleTypeFilterChange("type", "men's clothing")}>
            Men
          </button>
          <button 
            className={`rounded-full text-center p-2 transition-shadow duration-200 hover:cursor-pointer hover:shadow-lg ${typeFilter === "women's clothing" ? "bg-pink-500 text-white hover:shadow-pink-500/50" : "bg-gray-200 text-black"}`} 
            onClick={() => handleTypeFilterChange("type", "women's clothing")}>
            Women
          </button>
          <button 
            className={`rounded-full text-center p-2 transition-shadow duration-200 hover:cursor-pointer hover:shadow-lg ${typeFilter === "jewelery" ? "bg-purple-500 text-white hover:shadow-purple-500/50" : "bg-gray-200 text-black"}`} 
            onClick={() => handleTypeFilterChange("type", "jewelery")}>
            Jewelery
          </button>
          <button 
            className={`rounded-full text-center p-2 transition-shadow duration-200 hover:cursor-pointer hover:shadow-lg ${typeFilter === "electronics" ? "bg-sky-500 text-white hover:shadow-sky-500/50" : "bg-gray-200 text-black"}`} 
            onClick={() => handleTypeFilterChange("type", "electronics")}>
            Electronics
          </button>
          {typeFilter && (
            <button 
              className={`rounded-full text-center p-2 transition-shadow duration-200 hover:cursor-pointer hover:shadow-lg bg-gray-200`} 
              onClick={() => handleTypeFilterChange("type", null)}>
              Clear
            </button>
          )}
        </div>
        {productComponents.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">Aucun produit trouvé pour ce type.</p>
        ) : (
          productComponents
        )}
      </>
    )
  }

  return (
    <section className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:place-self-center">
      <h1 className="col-span-full text-2xl font-bold">Explorez nos différents produits</h1>
      <React.Suspense fallback={<div className="col-span-full text-center">Chargement des produits...</div>}>
        <Await resolve={products}>{renderProducts}</Await>
      </React.Suspense>
    </section>
  );
}
