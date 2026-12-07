import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllProducts } from "../services/productApi.js";

function StorePage() {
  // Products aur loading/error state ko page par dikhane ke liye rakho.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    // Page khulte hi public product list backend se lao.
    getAllProducts()
      .then((result) => {
        if (isMounted) {
          setProducts(result.products);
        }
      })
      .catch((error) => {
        // API fail ho toh error user ko clearly dikhao.
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message || "Products load nahi ho paaye."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    // Page band ho jaaye toh purani request ka result ignore karo.
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
              Snitch Store
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-900">
              Explore products
            </h1>
          </div>

          <nav className="flex gap-3">
            <Link
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-800 hover:border-amber-700"
              to="/login"
            >
              Login
            </Link>
            <Link
              className="rounded-lg bg-stone-900 px-4 py-2 text-sm text-white hover:bg-amber-700"
              to="/register"
            >
              Register
            </Link>
          </nav>
        </header>

        {loading && (
          <p className="rounded-lg bg-white p-5 text-stone-600">
            Products load ho rahe hain...
          </p>
        )}

        {!loading && errorMessage && (
          <p className="rounded-lg bg-red-50 p-5 text-red-700">
            {errorMessage}
          </p>
        )}

        {!loading && !errorMessage && products.length === 0 && (
          <p className="rounded-lg bg-white p-5 text-stone-600">
            Abhi koi product available nahi hai.
          </p>
        )}

        {!loading && !errorMessage && products.length > 0 && (
<section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {products.map((product) => (
    <Link
      className="overflow-hidden rounded-xl bg-white shadow-sm"
      key={product._id}
      to={`/products/${product._id}`}
    >
      {product.images?.[0]?.url ? (
        <img
          className="h-72 w-full object-cover"
          src={product.images[0].url}
          alt={product.title}
        />
      ) : (
        <div className="flex h-72 items-center justify-center bg-stone-200 text-sm text-stone-500">
          Product image nahi hai
        </div>
      )}

      <div className="p-5">
        <h2 className="text-xl font-semibold text-stone-900">
          {product.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">
          {product.description}
        </p>
        <p className="mt-4 font-medium text-amber-800">
          {product.price.currency} {product.price.amount.toLocaleString()}
        </p>
      </div>
    </Link>
  ))}
</section>
        )}
      </div>
    </main>
  );
}

export default StorePage;