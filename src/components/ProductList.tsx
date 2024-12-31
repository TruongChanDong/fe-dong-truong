/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import Pagination from "./Pagination";
import { Link, useNavigate } from "react-router-dom";
import { fetchProducts } from "../api/productApi";
import { addToCart } from "../redux/slice/cartSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";

interface ProductListProps {
  searchTerm: string;
}

const ProductsList: React.FC<ProductListProps> = ({ searchTerm }) => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const productPerPage = 8;

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts();
        setProducts(fetchedProducts.products);
        setLoading(false);
      } catch (err) {
        setError("Failed to load products");
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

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

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / productPerPage);
  const indexOfLastProduct = currentPage * productPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productPerPage;
  const currentProduct = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="sr-only">{t("products")}</h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {currentProduct.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-lg shadow-lg flex flex-col"
              >
                <Link to={`/product/${product.id}`} className="flex-grow">
                  <img
                    alt={product.title}
                    src={product.images[0] || "https://via.placeholder.com/150"}
                    className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-[7/8]"
                  />
                  <h3 className="mt-4 text-sm text-center text-gray-700 truncate">
                    {product.title}
                  </h3>
                </Link>

                <div className="flex flex-col justify-between flex-grow p-4">
                  <p className="mt-1 text-lg text-center font-medium text-gray-900">
                    {product.price}$
                  </p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300 mt-4"
                  >
                    {t("add_to_cart")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
};

export default ProductsList;
