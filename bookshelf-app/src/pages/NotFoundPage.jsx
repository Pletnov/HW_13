import { Link, useLocation } from "react-router";

function NotFoundPage() {
    const location = useLocation;

    return (
        <div className="has-text-centred py-6">
            <p className="title is-1">404</p>
            <p className="subtitle">
                Сторінки <code>{location.pathname}</code> не існує
            </p>
            <Link to="/">на головну</Link>
        </div>
    )
}
export default NotFoundPage;