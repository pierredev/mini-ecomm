import { Await, useLoaderData } from "react-router";
import { getProducts } from "../../../api";
import React from "react";
import { CartContext } from "../AppLayout";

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

export function loader() {
    // Fetch products and return them as a promise
    return { products: getProducts() };
}

export default function Products() {
  const { products } = useLoaderData<{ products: Promise<Product[]> }>();
  const { addToCart } = React.useContext(CartContext);
    
  function renderProducts(products: Product[]) {
    return (
        products.map((product) => (
          <div key={product.id} className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition-shadow duration-200 hover:shadow-lg">
            <img src={product.image} alt={product.title} className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="line-clamp-2 text-sm font-medium text-gray-900 sm:text-base">{product.title}</h3>
                <p className="text-sm text-slate-600">{product.category}</p>
                <div className="flex items-center" aria-label={`Note : ${product.rating.rate} sur 5`}>
                    {Array.from({ length: 5 }, (_, index) => (
                        <svg key={index} viewBox="0 0 20 20" fill="currentColor" className={`size-5 ${index < Math.round(product.rating.rate) ? 'text-yellow-400' : 'text-gray-300'}`}>
                            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
                        </svg>
                    ))}
                    <span className="text-xs text-gray-500 ml-1">({product.rating.count} avis)</span>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-semibold text-gray-900">{product.price}€</p>
                    <button
                        onClick={()=> addToCart(product)}
                        type="button"
                        className="rounded-md border bg-gray-900 text-white hover:bg-gray-700 px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm cursor-pointer"
                        aria-label={`Ajouter ${product.title} au panier`}
                    >Ajouter
                    </button>
                </div>
            </div>
          </div>
        ))
    );
  }

  return (
    <section className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:place-self-center">
      <React.Suspense fallback={<div className="col-span-full text-center">Chargement des produits...</div>}>
        <Await resolve={products}>{renderProducts}</Await>
      </React.Suspense>
    </section>
  );
}
