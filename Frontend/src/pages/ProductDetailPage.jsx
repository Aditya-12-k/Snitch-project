import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getProductDetails } from "../services/productApi.js";

function ProductDetailPage() {
  // URL se product ID lo, jaise /products/abc123.
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    // ID ke zariye backend se product ki details lao.
    getProductDetails(productId)
      .then((result) => {
        if (isMounted) setProduct(result.product);
      })
      .catch((error) => {
        // Invalid ID ya missing product ka backend message dikhayo.
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message || "Product load nahi ho paaya."
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    // Page band ho jaaye toh purani request ka result ignore karo.
    return () => {
      isMounted = false;
    };
  }, [productId]);

  if (loading) {
    return <p className="p-6 text-stone-700">Product load ho raha hai...</p>;
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen bg-stone-100 p-6">
        <p className="rounded-lg bg-red-50 p-4 text-red-700">{errorMessage}</p>
        <Link className="mt-4 inline-block text-amber-800 underline" to="/">
          Store par wapas jao
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 sm:px-10">
      <article className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <Link className="text-sm text-amber-800 underline" to="/">
          ← Store par wapas
        </Link>

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {product.images?.[0]?.url ? (
            <img
              className="max-h-[520px] w-full rounded-xl object-cover"
              src={product.images[0].url}
              alt={product.title}
            />
          ) : (
            <div className="flex min-h-72 items-center justify-center rounded-xl bg-stone-200 text-stone-500">
              Product image nahi hai
            </div>
          )}

          <div>
            <h1 className="text-3xl font-semibold text-stone-900">
              {product.title}
            </h1>
            <p className="mt-4 whitespace-pre-line text-stone-600">
              {product.description}
            </p>
            <p className="mt-6 text-xl font-semibold text-amber-800">
              {product.price.currency}{" "}
              {product.price.amount.toLocaleString()}
            </p>

            {product.variants?.length > 0 && (
              <section className="mt-8">
                <h2 className="text-lg font-semibold text-stone-900">
                  Available variants
                </h2>

                <ul className="mt-3 space-y-3">
                  {product.variants.map((variant) => (
                    <li
                      className="rounded-lg border border-stone-200 p-4"
                      key={variant._id}
                    >
                      <p className="text-sm text-stone-700">
                        {Object.entries(variant.attributes ?? {})
                          .map(([name, value]) => `${name}: ${value}`)
                          .join(" · ") || "Standard variant"}
                      </p>
                      <p className="mt-1 text-sm text-stone-500">
                        Stock: {variant.stock}
                      </p>
                      {variant.price && (
                        <p className="mt-1 text-sm font-medium text-amber-800">
                          {variant.price.currency}{" "}
                          {variant.price.amount.toLocaleString()}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}

export default ProductDetailPage;