import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="page-container message-page">
      <h1>404</h1>
      <p>The page you requested could not be found.</p>

      <Link to="/" className="button">
        Return Home
      </Link>
    </main>
  );
}

export default NotFoundPage;