import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

function AuthForm() {

  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      loginWithRedirect();
    }
  }, [isAuthenticated, isLoading, loginWithRedirect]);

  return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Redirecting...</h2>;
}

export default AuthForm;
