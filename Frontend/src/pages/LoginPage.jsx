import { useState } from "react";
import { Link } from "react-router";
import { loginUser } from "../services/authApi.js";
import { useNavigate } from "react-router";

function LoginPage() {
  // Email aur password ki current values state mein rakho.
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Request ka status aur message screen par dikhane ke liye.
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
// Login ke baad sahi page par jaane ke liye.
const navigate = useNavigate();
  // User ke type kiye hue email ya password ko state mein update karo.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Login API call karo; backend successful login par HttpOnly cookie set karta hai.
  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const result = await loginUser(formData);
      // Seller login kare toh uske dashboard par bhejo.
      if(result.user.role==="seller"){
        navigate("/seller/dashboard");
        return;
      }
      // Buyer storefront abhi nahi bana hai, isliye success message dikhate raho.
setSuccessMessage(`Welcome back, ${result.user.fullname}!`);
    } catch (error) {
      // Backend ka error dikhayo, warna ek simple fallback message.
      setErrorMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      // Request khatam hone par button dobara enable karo.
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-stone-100 md:grid-cols-2">
      <section className="hidden flex-col justify-between bg-stone-950 p-12 text-white md:flex">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
          Snitch
        </p>

        <div>
          <p className="text-sm uppercase tracking-widest text-stone-400">
            Welcome back
          </p>
          <h1 className="mt-4 text-5xl font-light leading-tight">
            Your style,
            <br />
            your space.
          </h1>
          <p className="mt-5 max-w-sm text-stone-400">
            Sign in to explore products or manage your seller dashboard.
          </p>
        </div>

        <p className="text-xs text-stone-500">A place for your next favorite.</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            Sign in
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-stone-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Enter your account details to continue.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-stone-700">
              Email
              <input
                className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </label>

            <label className="block text-sm font-medium text-stone-700">
              Password
              <input
                className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </label>

            {errorMessage && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            {successMessage && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {successMessage}
              </p>
            )}

            <button
              className="w-full rounded-lg bg-stone-900 px-4 py-3 font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-stone-600">
            Don&apos;t have an account?{" "}
            <Link
              className="font-medium text-amber-800 underline"
              to="/register"
            >
              Create one
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;