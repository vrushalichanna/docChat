import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { currentUser, logout, type AuthUser } from "./api";

export default function HomePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    currentUser()
      .then((nextUser) => {
        if (active) {
          setUser(nextUser);
        }
      })
      .catch((caught: unknown) => {
        if (!active) {
          return;
        }
        setError(caught instanceof Error ? caught.message : "Could not load your account");
        setUser(null);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    setError(null);
    try {
      await logout();
      navigate("/login");
    } catch (caught: unknown) {
      setError(caught instanceof Error ? caught.message : "Could not log out");
    }
  }

  if (user === undefined) {
    return (
      <main>
        <h1>docChat</h1>
        <p>Loading...</p>
      </main>
    );
  }

  if (error && !user) {
    return (
      <main>
        <h1>docChat</h1>
        <p className="error">{error}</p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main>
      <h1>docChat</h1>
      <p>Signed in as {user.email}</p>
      {error && <p className="error">{error}</p>}
      <button type="button" onClick={handleLogout}>
        Log out
      </button>
    </main>
  );
}
