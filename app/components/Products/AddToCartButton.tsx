import type { Product } from "./ProductCard";

interface AddToCartButtonProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function AddToCartButton({ product, onAddToCart }: AddToCartButtonProps) {
  return (
    <button
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onAddToCart(product);
      }}
      type="button"
      className="rounded-md border bg-orange-500 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-orange-600 sm:text-sm cursor-pointer"
      aria-label={`Ajouter ${product.title} au panier`}>
      Ajouter
    </button>
  );
}
