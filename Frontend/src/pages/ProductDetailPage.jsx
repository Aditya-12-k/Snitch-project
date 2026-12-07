import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { addItemToCart } from "../services/cartApi.js";
import { getProductDetails } from "../services/productApi.js";

function ProductDetailPage() {
  // URL se product ki ID read karo.
  const { productId } = useParams();

  // React state page ka data aur request status sambhalti hai.
  const [product, setProduct] = useState(null);
  const [selectedVariantId, setSelectedVariantId] = useState("");
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  // Product ID milne par uski details backend se load karo.
  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setErrorMessage("");
    setProduct(null);
    setSelectedVariantId("");

    getProductDetails(productId)
      .then((result) => {
        if (isMounted) {
          setProduct(result.product);
        }
      })
      .catch((error) => {
        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message || "Product load nahi ho paaya."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    // Page change ho toh purani request ka result ignore karo.
    return () => {
      isMounted = false;
    };
  }, [productId]);

  // Button click par selected variant cart mein add karo.
  async function handleAddToCart() {
    if (!selectedVariantId) {
      setErrorMessage("Pehle ek variant select karo.");
      return;
    }

    setAddingToCart(true);
    setErrorMessage("");
    setCartMessage("");

    try {
      await addItemToCart(productId, selectedVariantId);
      setCartMessage("Product cart mein add ho gaya.");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Cart mein product add nahi ho paaya."
      );
    } finally {
      setAddingToCart(false);
    }
  }

  if (loading) {
    return <p className="p-6 text-stone-700">Product load ho raha hai...</p>;
  }

  if (errorMessage && !product) {
    return (
      <main className="min-h-screen bg-stone-100 p-6">
        <p className="rounded-lg bg-red-50 p-4 text-red-700">
          {errorMessage}
        </p>
        <Link className="mt-4 inline-block text-amber-800 underline" to="/">
          Store par wapas jao
        </Link>
      </main>
    );
  }

  const selectedVariant = product.variants.find(
    (variant) => variant._id === selectedVariantId
  );
  const displayedPrice = selectedVariant?.price ?? product.price;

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
              {displayedPrice.currency}{" "}
              {displayedPrice.amount.toLocaleString()}
            </p>

            {product.variants.length > 0 ? (
              <div className="mt-6">
                <label
                  className="block text-sm font-medium text-stone-700"
                  htmlFor="product-variant"
                >
                  Variant select karo
                </label>

                <select
                  className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-4 py-3"
                  id="product-variant"
                  value={selectedVariantId}
                  onChange={(event) => {
                    setSelectedVariantId(event.target.value);
                    setErrorMessage("");
                    setCartMessage("");
                  }}
                >
                  <option value="">Variant choose karo</option>

                  {product.variants.map((variant) => {
                    // Har variant ke attributes se readable option label banao.
                    const variantLabel = Object.entries(
                      variant.attributes ?? {}
                    )
                      .map(([name, value]) => `${name}: ${value}`)
                      .join(", ");

                    return (
                      <option
                        key={variant._id}
                        value={variant._id}
                        disabled={variant.stock < 1}
                      >
                        {variantLabel || "Standard"} — Stock: {variant.stock}
                      </option>
                    );
                  })}
                </select>

                <button
                  className="mt-4 w-full rounded-lg bg-stone-900 px-4 py-3 font-medium text-white disabled:opacity-60"
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!selectedVariantId || addingToCart}
                >
                  {addingToCart ? "Cart mein add ho raha hai..." : "Add to cart"}
                </button>

                {cartMessage && (
                  <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {cartMessage}
                  </p>
                )}

                {errorMessage && (
                  <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {errorMessage}
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-6 text-sm text-stone-500">
                Is product ka koi variant available nahi hai.
              </p>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}

export default ProductDetailPage;