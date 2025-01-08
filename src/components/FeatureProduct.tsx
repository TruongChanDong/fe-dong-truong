// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { useState, useEffect } from "react";
// import { fetchProducts } from "../api/productApi";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   images: string[];
//   description: string;
// }

// export default function FeatureProduct() {
//   const { t } = useTranslation();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const loadProducts = async () => {
//       try {
//         const fetchedProducts = await fetchProducts();
//         setProducts(fetchedProducts.products);
//         setLoading(false);
//       } catch (err) {
//         setError("Failed to load products");
//         setLoading(false);
//       }
//     };

//     loadProducts();
//   }, []);

//   if (loading)
//     return <div className="text-center">Loading featured products...</div>;
//   if (error) return <div className="text-center text-red-600">{error}</div>;

//   return (
//     <section className="py-16 bg-gray-50 flex justify-center">
//       <div className="w-full max-w-6xl">
//         <h2 className="text-4xl font-bold text-center mb-10">
//           {t("featuredProducts")}
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
//           {products.slice(0, 3).map((product) => (
//             <div
//               key={product.id}
//               className="bg-white p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-xs flex flex-col"
//             >
//               <img
//                 src={product.images[0]}
//                 alt={product.title}
//                 className="h-48 w-full object-cover rounded-md mb-4"
//               />
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                 {product.title}
//               </h3>
//               <p className="text-lg text-gray-600 mb-2">${product.price}</p>
//               <p className="text-sm text-gray-500 mb-4 flex-grow">
//                 {product.description}
//               </p>
//               <Link
//                 to={`/product/${product.id}`}
//                 className="mt-auto bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-center block w-full"
//               >
//                 {t("viewDetails")}
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
