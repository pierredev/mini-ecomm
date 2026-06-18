import { Link } from "react-router";

export default function Error() {
    return (
        <div className="grid min-h-350px max-w-lg place-self-center p-4 gap-y-4">
            <h1 className="text-2xl font-bold mb-4">Oups ! Une erreur est survenue.</h1>
            <p>Nous sommes désolés, mais quelque chose s'est mal passé. Veuillez réessayer plus tard.</p>
            <Link to="/" className="text-center py-2 text-white bg-orange-500 rounded-md hover:bg-orange-600 transition-transform hover:transform-[translate(1px,1px)]">
                Retour à l'accueil
            </Link>
        </div>
    );
}