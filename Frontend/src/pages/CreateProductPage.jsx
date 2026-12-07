import { useState } from "react";
import { useNavigate } from "react-router";
import { createProduct } from "../services/productApi.js";

function CreateProductPage() {
  // Form ke text fields aur selected images ko state mein rakho.
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priceAmount: "",
    priceCurrency: "INR",
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Product save hone ke baad dashboard par wapas jaane ke liye.
  const navigate = useNavigate();

  // Har input ki nayi value form state mein save karo.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // User ki selected image files ko state mein rakho.
  function handleImageChange(event) {
    setImages(Array.from(event.target.files ?? []));
  }

  // Form fields aur images ko multipart request bana kar backend bhejo.
  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    // Backend maximum 7 images aur har image ke liye 5 MB allow karta hai.
    if (images.length > 7 || images.some((image) => image.size > 5 * 1024 * 1024)) {
      setErrorMessage("Maximum 7 images select karo; har image 5 MB se chhoti ho.");
      return;
    }

    setLoading(true);

    try {
      const productFormData = new FormData();

      // Text fields ko multipart form mein add karo.
      Object.entries(formData).forEach(([key, value]) => {
        productFormData.append(key, value);
      });

      // Har image ko images naam se bhejo, jise backend Multer read karta hai.
      images.forEach((image) => {
        productFormData.append("images", image);
      });

      await createProduct(productFormData);
      navigate("/seller/dashboard");
    } catch (error) {
      // Backend validation errors ya general message user ko dikhao.
      const validationMessages = error.response?.data?.errors
        ?.map((item) => item.message)
        .join(", ");

      setErrorMessage(
        validationMessages ||
          error.response?.data?.message ||
          "Product create nahi ho paaya."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-10 sm:px-10">
      <section className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
          Seller dashboard
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-stone-900">
          Naya product
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Product ki details bharo; image optional hai.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-stone-700">
            Product title
            <input
              className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </label>

          <label className="block text-sm font-medium text-stone-700">
            Description
            <textarea
              className="mt-2 min-h-32 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-stone-700">
              Price
              <input
                className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-amber-600"
                name="priceAmount"
                type="number"
                min="0"
                step="0.01"
                value={formData.priceAmount}
                onChange={handleChange}
                required
              />
            </label>

            <label className="block text-sm font-medium text-stone-700">
              Currency
              <select
                className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none focus:border-amber-600"
                name="priceCurrency"
                value={formData.priceCurrency}
                onChange={handleChange}
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
              </select>
            </label>
          </div>

          <label className="block text-sm font-medium text-stone-700">
            Product images
            <input
              className="mt-2 block w-full rounded-lg border border-stone-300 p-3 text-sm"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
            />
            <span className="mt-1 block text-xs text-stone-500">
              Maximum 7 images; har image 5 MB se chhoti honi chahiye.
            </span>
          </label>

          {errorMessage && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          <button
            className="w-full rounded-lg bg-stone-900 px-4 py-3 font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? "Product save ho raha hai..." : "Product create karo"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default CreateProductPage;