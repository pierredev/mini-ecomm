import { Link } from "react-router";

export default function Welcome() {
  return (
    <div className="grid min-h-350px max-w-lg place-self-center p-4 gap-y-4">
      <h1 className="text-2xl font-bold mb-4">Vous cherchez un produit ? Nous l'avons !</h1>
      <p>Consultez notre catalogue et trouvez le produit parfait pour vous.</p>
      <Link to="/products" className="text-center py-2 text-white bg-orange-500 rounded-md hover:bg-orange-600 transition-transform hover:transform-[translate(1px,1px)]">
        Voir les produits
      </Link>
    </div>
  );
}