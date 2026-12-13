import { useRouteError, useNavigate } from "react-router";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";

function ErrorPage() {
    const error = useRouteError();
    const navigate = useNavigate();

    return (
        <div className="container">
            <ErrorMessage text={error} />
            <button
                className="button"
                onClick={() => navigate(-1)}
            >
                ← Назад
            </button>
            <button
                className="button is-primary"
                onClick={() => navigate("/")}
            >
                На головну
            </button>
        </div>
    );
}
export default ErrorPage;