import { NavLink } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="container py-4">
      <h1 className="display-4 fw-normal">404</h1>
      <p>Page not found.</p>
      <NavLink to="/">Return to User Behavior Data</NavLink>
    </main>
  );
}

export default NotFoundPage;