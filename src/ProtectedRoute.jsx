import { useAuth0 } from "@auth0/auth0-react";

function ProtectedRoute({ children }) {

  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <h2>Loading...</h2>;

  return isAuthenticated ? children : <h2>Please Login</h2>;
}

export default ProtectedRoute;
