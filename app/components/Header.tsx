import { Link } from "react-router";

export default function Header() {
    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">
                    #E-commerce App
                </Link>
                <nav>
                    <Link to="/products" className="mr-4 hover:underline">
                        Produits
                    </Link>
                    <Link to="/about" className="hover:underline">
                        Mon panier
                    </Link>
                </nav>
            </div>
        </header>
    );  
}