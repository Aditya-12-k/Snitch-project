
import { registerUser } from "../services/authApi.js";
import { useState } from "react";
import {useNavigate} from "react-router";
function RegisterPage() {
  // Form ke saare inputs React state mein rakho.
  const [formData, setFormData] = useState({
    fullname: "",
    contact: "",
    email: "",
    password: "",
    isSeller: false,
  });

  // Loading, error aur success message ko alag track karo.
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
// Seller registration ke baad dashboard par jaane ke liye.
const navigate = useNavigate();
  // Input badalne par uski nayi value state mein save karo.
  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  // Form submit karke backend ke register endpoint ko call karo.
  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      
      const result = await registerUser(formData);

// Naya seller seedha apne dashboard par jaayega.
if (result.user.role === "seller") {
  navigate("/seller/dashboard");
  return;
}

// Buyer storefront abhi nahi hai, toh registration success dikhao.
setSuccessMessage(
  `${result.message}. Welcome, ${result.user.fullname}!`
);
    } catch (error) {
      // Backend validation errors ya general error user ko dikhao.
      const validationMessages = error.response?.data?.errors
        ?.map((item) => item.message)
        .join(", ");

      setErrorMessage(
        validationMessages ||
          error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      // Request successful ho ya fail, button phir se enable karo.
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
            Welcome to Snitch
          </p>
          <h1 className="mt-4 text-5xl font-light leading-tight">
            Find your
            <br />
            own style.
          </h1>
          <p className="mt-5 max-w-sm text-stone-400">
            Create an account to explore the store or manage your products.
          </p>
        </div>

        <p className="text-xs text-stone-500">A place for your next favorite.</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            Create account
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-stone-900">
            Join Snitch
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Enter your details to get started.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-stone-700">
              Full name
              <input
                className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
                minLength={3}
                required
                autoComplete="name"
              />
            </label>

            <label className="block text-sm font-medium text-stone-700">
              Contact number
              <input
                className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
                name="contact"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit number"
                value={formData.contact}
                onChange={handleChange}
                required
                autoComplete="tel"
              />
            </label>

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
                minLength={6}
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </label>

            <label className="flex items-center gap-3 text-sm text-stone-700">
              <input
                className="h-4 w-4 accent-amber-700"
                name="isSeller"
                type="checkbox"
                checked={formData.isSeller}
                onChange={handleChange}
              />
              I want to register as a seller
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
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default RegisterPage;