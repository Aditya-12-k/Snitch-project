import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getSellerProducts } from "../services/productApi.js";

function SellerDashboardPage() {
  // Products aur page ke loading/error status ko state mein rakho.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Page khulte hi backend se seller ke products mangwao.
    async function loadProducts() {
      try {
        const result = await getSellerProducts();
        setProducts(result.products);
      } catch (error) {
        // Backend ka error screen par dikhayo.
        setErrorMessage(
          error.response?.data?.message || "Products load nahi ho paaye."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
              Snitch Seller
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-stone-900">
              Your Dashboard
            </h1>
          </div>

<Link
  className="rounded-lg bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
  to="/seller/create-product"
>
  Naya product
</Link>
        </header>

        {loading && (
          <p className="rounded-lg bg-white p-5 text-stone-600 shadow-sm">
            Products load ho rahe hain...
          </p>
        )}

        {!loading && errorMessage && (
          <p className="rounded-lg bg-red-50 p-5 text-red-700">
            {errorMessage}
          </p>
        )}

        {!loading && !errorMessage && products.length === 0 && (
          <p className="rounded-lg bg-white p-5 text-stone-600 shadow-sm">
            Abhi aapke koi products nahi hain.
          </p>
        )}

        {!loading && !errorMessage && products.length > 0 && (
          <>
            <p className="mb-5 text-sm text-stone-600">
              Aapke total products: {products.length}
            </p>

            <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  className="overflow-hidden rounded-xl bg-white shadow-sm"
                  key={product._id}
                >
                  {product.images?.[0]?.url ? (
                    <img
                      className="h-64 w-full object-cover"
                      src={product.images[0].url}
                      alt={product.title}
                    />
                  ) : (
                    <div className="flex h-64 items-center justify-center bg-stone-200 text-sm text-stone-500">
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
                      {product.price.currency}{" "}
                      {product.price.amount.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Variants: {product.variants.length}
                    </p>
                  </div>
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default SellerDashboardPage;