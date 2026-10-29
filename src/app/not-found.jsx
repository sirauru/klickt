import Link from "next/link";
import "./not-found.css";

function NotFound() {
    return (
        <main className="not-found">
            <h1 className="not-found__title">Page not found</h1>
            <p className="not-found__text">This page does not exist or is not published.</p>
            <Link href="/" className="not-found__link">
                Go to Klickt
            </Link>
        </main>
    );
}

export default NotFound;