import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { getCurrentUser } from "../services/authApi.js";

function RequireSeller({ children }) {
  // Check hone tak loading dikhayenge; phir user ya error save hoga.
  const [authState, setAuthState] = useState({
    loading: true,
    user: null,
    error: "",
  });

  useEffect(() => {
    let isMounted = true;

    // Backend cookie verify karke current user aur uska role batata hai.
    getCurrentUser()
      .then((result) => {
        if (isMounted) {
          setAuthState({
            loading: false,
            user: result.user,
            error: "",
          });
        }
      })
      .catch((error) => {
        if (!isMounted) return;

        // Login cookie missing/invalid ho toh user ko login page bhejo.
        if (error.response?.status === 401) {
          setAuthState({ loading: false, user: null, error: "" });
          return;
        }

        // Server ya network error ho toh usse chupane ke bajaye dikhao.
        setAuthState({
          loading: false,
          user: null,
          error: error.response?.data?.message || "User verify nahi ho paaya.",
        });
      });

    // Page change/unmount ho toh purani request ka result ignore karo.
    return () => {
      isMounted = false;
    };
  }, []);

  if (authState.loading) {
    return <p className="p-6 text-stone-700">Login check ho raha hai...</p>;
  }

  if (authState.error) {
    return (
      <p className="m-6 rounded-lg bg-red-50 p-4 text-red-700">
        {authState.error}
      </p>
    );
  }

  if (!authState.user || authState.user.role !== "seller") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default RequireSeller;