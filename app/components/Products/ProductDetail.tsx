import { Await, Link, useLoaderData, useLocation, type Params } from "react-router";
import { getProductById } from "../../../api";
import type { Product } from "./ProductCard";
import AddToCartButton from "./AddToCartButton";
import { Suspense } from "react";
import useCart from "~/hooks/useCart";

export async function loader({ params }: { params: Params<string> }) {
    const productId = Number(params.productId);
    if (isNaN(productId)) {
        throw new Error("Invalid product ID");
    }
    return {product : getProductById(productId)};
}

export default function ProductDetail() {
    const { product } = useLoaderData<{ product: Product }>();
    const { addToCart } = useCart();
    const search = useLocation().state?.search || "";

    return (
        <div className="flex flex-col min-h-350px max-w-5xl items-center gap-4 md:flex-row md:flex-wrap md:gap-8">
            <Link 
                to={`..${search}`}
                relative="path" 
                className="mr-4 font-light hover:underline"
            >
                &larr; Back to Products
            </Link>
            <Suspense fallback={<div className="text-center">Chargement du produit...</div>}>
                <Await resolve={product}>
                    {(resolvedProduct) => (
                        <div className="flex w-full flex-col items-center p-4 gap-4 shadow-xl rounded-md md:flex-row md:items-start">
                            <img 
                                src={resolvedProduct.image} 
                                alt={resolvedProduct.title} 
                                className="size-64 object-contain" />
                            <div className="flex flex-col items-center gap-2 md:items-start">
                                <h1 className="text-2xl font-bold">{resolvedProduct.title}</h1>
                                <p className="font-light"><span className="font-semibold">Price:</span> ${resolvedProduct.price}</p>
                                <p className="font-light"><span className="font-semibold">Description:</span> {resolvedProduct.description}</p>
                                <p className="font-light"><span className="font-semibold">Category:</span> {resolvedProduct.category}</p>
                                <AddToCartButton product={resolvedProduct} onAddToCart={addToCart} />
                            </div>
                        </div>
                    )}
                </Await>
            </Suspense>
        </div>
    );
}