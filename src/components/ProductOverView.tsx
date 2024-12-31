/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addToCart } from "../redux/slice/cartSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { fetchProduct } from "../api/productApi";

const ProductOverView = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleAddToCart = (product: any) => {
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }
    const cartProduct: any = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0] || "https://via.placeholder.com/150",
    };
    dispatch(addToCart(cartProduct));
  };

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        if (id) {
          const data = await fetchProduct(id);
          setProduct(data);
        }
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProductData();
  }, [id, t]);

  if (loading) return <div>{t("loading")}</div>;
  if (error) return <div>{error}</div>;

  if (!product) return <div>{t("no_product_found")}</div>;

  return (
    <div className="bg-white">
      <div className="pt-6">
        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-x-8 lg:px-8">
          {product.images?.map((image: string, index: number) => (
            <img
              key={index}
              alt={`Product image ${index + 1}`}
              src={image}
              className="hidden size-full rounded-lg object-cover lg:block"
            />
          ))}
        </div>

        <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {product.title}
            </h1>
          </div>

          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h2 className="sr-only">{t("price")}</h2>
            <p className="text-3xl tracking-tight text-gray-900">
              {product.price} $
            </p>

            <div className="mt-10">
              <button
                onClick={() => handleAddToCart(product)}
                type="button"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                {t("add_to_cart")}
              </button>
            </div>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6">
            <div>
              <h3 className="sr-only">{t("description")}</h3>

              <div className="space-y-6">
                <p className="text-base text-gray-900">{product.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductOverView;
