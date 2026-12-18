import { Link, useNavigate } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound({
  title = "Page not found",
  message = "The page you are looking for doesn't exist or may have been moved.",
  backTo = "/dashboard",
  backLabel = "Back to Dashboard",
}) {
  const navigate = useNavigate();

  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-code" aria-hidden="true">
          <span>4</span>
          <span className="not-found-zero" />
          <span>4</span>
        </div>

        <span className="not-found-eyebrow">ERROR 404</span>
        <h2>{title}</h2>
        <p>{message}</p>

        <div className="not-found-actions">
          <Link to={backTo} className="not-found-primary">
            {backLabel}
          </Link>

          <button
            type="button"
            className="not-found-secondary"
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </button>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
