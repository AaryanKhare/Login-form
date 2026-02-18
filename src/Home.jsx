import { useAuth0 } from "@auth0/auth0-react";
import "./Auth.css";

function Home() {
  const { user, logout, isLoading } = useAuth0();

  if (isLoading) return null;

  const role = user?.["https://myapp.com/role"] || "user";

  return (
    <div className="home-page">
      <div className="navbar">
        <button
          className="logout-btn"
          onClick={() =>
            logout({
              logoutParams: {
                returnTo: window.location.origin,
              },
            })
          }
        >
          Logout
        </button>
      </div>

      <div className="center-content">
        <h1 className="role-title">
          {role === "admin" ? "USER - ADMIN" : "USER - USER"}
        </h1>

        <p className="email-text">email - {user?.email}</p>
      </div>
    </div>
  );
}

export default Home;
