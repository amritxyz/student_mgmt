import { jwtDecode } from "jwt-decode";
import { useEffect, useState, createContext, useContext } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext();

/* Helper: get_token */
function get_token() {
  return localStorage.getItem("token");
}

/* Helper: is_token_valid */
function is_token_valid(token) {
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    return decoded.exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

/* Helper: decode_user */
function decode_user(token) {
  try {
    const { exp, iat, role, ...user } = jwtDecode(token);
    console.log(user);
    return { ...user, role };
  } catch {
    return null;
  }
}

/* Helper: init_auth */
function init_auth() {
  const token = get_token();
  if (!is_token_valid(token)) {
    localStorage.removeItem("token");
    return { is_logged_in: false, user: null };
  }
  return { is_logged_in: true, user: decode_user(token) };
}

/* Check for admin role */
function is_admin(user) {
  return user?.role === "admin";
}

export function UseAuth() {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("UseAuth must be used in auth_provider");
  return context;
}

export function AuthProvider({ children }) {
  const [{ is_logged_in, user }, set_auth] = useState(init_auth);

  /* API url */
  const api_url = import.meta.env.VITE_API_URL;

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token && is_token_valid(token)) {
        console.log("Valid token");
        // set_is_logged_in(true);
      } else {
        console.log("Invalid token");
        localStorage.removeItem("token");
        // set_is_logged_in(false);
      }
    } catch (err) {
      console.error("Token check failed:", err);
      // set_is_logged_in(false);
    }
  }, []);

  async function login(values) {
    try {
      const res = await fetch(`${api_url}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      })
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message ?? "Login failed.");
        return { success: false, message: "Internal server error" };
      }
      localStorage.setItem("token", data.token);
      set_auth({ is_logged_in: true, user: decode_user(data.token) });
      toast.success("Login successful.");
      return {
        success: true,
        user: decode_user(data.token)
      };
    } catch (err) {
      toast.error("Internal server error");
      return { success: false, message: err.message };
    }
  }

  async function signup(values) {
    try {
      const res = await fetch(`${api_url}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message ?? "Registration failed.");
        return { success: false };
      }
      toast.success("Registration successful. Please log in.");
      return { success: true };
    } catch {
      toast.error("Server error. Please try again.");
      return { success: false };
    }
  }

  function logout() {
    localStorage.removeItem("token");
    set_auth({ is_logged_in: false, user: null });
  }

  function get_auth_token() {
    const token = get_token();
    if (!is_token_valid(token)) {
      logout();
      return null;
    }
    return token;
  }

  const values = {
    is_logged_in,
    user,
    login,
    signup,
    logout,
    get_auth_token,
    is_admin
  };

  return (
    <AuthContext.Provider value={values}>
      {children}
    </ AuthContext.Provider>
  );
}
