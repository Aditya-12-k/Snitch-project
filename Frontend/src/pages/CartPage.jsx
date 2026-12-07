import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getCart,incrementCartItem } from "../services/cartApi.js";

function CartPage() {
  // Cart data, loading aur error ko React state mein rakho.
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
// Quantity update request aur uska error track karo.
const [updatingItemId, setUpdatingItemId] = useState("");
const [actionError, setActionError] = useState("");
// Selected cart item ki quantity backend se 1 badhao.
async function handleIncrement(item) {
  const productId = item.product._id;
  const variantId = String(item.variant);

  setUpdatingItemId(item._id);
  setActionError("");

  try {
    await incrementCartItem(productId, variantId);

    // PATCH response populated nahi hota, isliye updated cart dobara fetch karo.
    const result = await getCart();
    setCart(result.cart);
  } catch (error) {
    setActionError(
      error.response?.data?.message || "Quantity update nahi ho paayi."
    );
  } finally {
    setUpdatingItemId("");
  }
}  
useEffect(() => {
    let isMounted = true;

    // Page khulte hi login user ka cart fetch karo.
    getCart()
      .then((result) => {
        if (isMounted) {
          setCart(result.cart);
        }
      })
      .catch((error) => {
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message || "Cart load nahi ho paaya."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    // Page band/change ho toh purani request ka result ignore karo.
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p className="p-6">Cart load ho raha hai...</p>;
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen p-6">
        <p className="rounded-lg bg-red-50 p-4 text-red-700">
          {errorMessage}
        </p>
        <Link className="mt-4 inline-block underline" to="/login">
          Login par jao
        </Link>
      </main>
    );
  }

  const items = cart?.items ?? [];

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 sm:px-10">
      <section className="mx-auto max-w-4xl">
        <Link className="text-sm text-amber-800 underline" to="/">
          ← Store par wapas
        </Link>

        <h1 className="my-6 text-3xl font-semibold text-stone-900">
          Mera cart
        </h1>
{actionError && (
  <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
    {actionError}
  </p>
)}
        {items.length === 0 ? (
          <p className="rounded-lg bg-white p-5 text-stone-600">
            Cart abhi khaali hai.
          </p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => {
              // Product document se selected variant ki details dhoondo.
              const variant = item.product.variants?.find(
                (entry) => entry._id === item.variant
              );

              const attributes = Object.entries(variant?.attributes ?? {})
                .map(([name, value]) => `${name}: ${value}`)
                .join(", ");

              return (
                <article
                  className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row"
                  key={item._id}
                >
                  {item.product.images?.[0]?.url ? (
                    <img
                      className="h-40 w-full rounded-lg object-cover sm:w-32"
                      src={item.product.images[0].url}
                      alt={item.product.title}
                    />
                  ) : (
                    <div className="flex h-40 w-full items-center justify-center rounded-lg bg-stone-200 text-sm text-stone-500 sm:w-32">
                      Image nahi hai
                    </div>
                  )}

                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-stone-900">
                      {item.product.title}
                    </h2>

                    <p className="mt-2 text-sm text-stone-600">
                      {attributes || "Standard variant"}
                    </p>

                    <p className="mt-1 text-sm text-stone-600">
                      Quantity: {item.quantity}
                    </p>
{/* Click par isi item ki quantity 1 badhao. */}
<button
  className="mt-2 rounded border border-stone-300 px-3 py-1 text-sm disabled:opacity-60"
  type="button"
  onClick={() => handleIncrement(item)}
  disabled={updatingItemId === item._id}
>
  {updatingItemId === item._id ? "Updating..." : "Quantity +1"}
</button>
                    <p className="mt-3 font-medium text-amber-800">
                      {item.price.currency} {item.price.amount.toLocaleString()}{" "}
                      per item
                    </p>

                    <p className="mt-1 text-sm text-stone-700">
                      Line total: {item.price.currency}{" "}
                      {(item.price.amount * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default CartPage;