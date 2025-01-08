// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { FaEdit, FaTrashAlt } from "react-icons/fa";
// import { fetchProducts } from "../../redux/slice/productSlice";
// import {
//   addProduct,
//   editProduct,
//   deleteProduct,
//   searchProduct,
// } from "../../api/productApi";
// import { RootState, AppDispatch } from "../../redux/store";
// import Search from "../search";
// import Pagination from "../elements/pagination";
// import LanguageSwitcher from "../language-switcher";
// import { useTranslation } from "react-i18next";

// const AdminProduct: React.FC = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { t } = useTranslation();
//   const { products, loading, error } = useSelector(
//     (state: RootState) => state.product
//   );

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentProduct, setCurrentProduct] = useState<any>(null);
//   const [searchQuery, setSearchQuery] = useState<string>("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   const filteredProducts = products.filter((product) =>
//     product.title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

//   const currentProducts = filteredProducts.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   useEffect(() => {
//     dispatch(fetchProducts());
//   }, [dispatch]);

//   const handleDelete = (id: any) => {
//     deleteProduct(id);
//   };

//   const openAddForm = () => {
//     setIsModalOpen(true);
//     setIsEditing(false);
//     setCurrentProduct(null);
//   };

//   const openEditForm = (product: any) => {
//     setIsModalOpen(true);
//     setIsEditing(true);
//     setCurrentProduct(product);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setCurrentProduct(null);
//   };

//   const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const formData = new FormData(event.currentTarget);
//     const productData = {
//       id: currentProduct?.id || Date.now(),
//       title: formData.get("title") as string,
//       description: formData.get("description") as string,
//       price: parseFloat(formData.get("price") as string),
//       images: currentProduct?.images || [],
//     };

//     try {
//       if (isEditing) {
//         await editProduct(currentProduct.id, productData);
//       } else {
//         await addProduct(productData);
//       }
//       closeModal();
//     } catch (error) {
//       console.error("Error submitting product:", error);
//     }
//   };

//   const handleSearch = async (query: string) => {
//     setSearchQuery(query);
//     try {
//       const results = await searchProduct(query);
//       if (results) {
//         dispatch({
//           type: "product/searchSuccess",
//           payload: results,
//         });
//       }
//     } catch (error) {
//       console.error("Error during search:", error);
//     }
//   };

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <span className="text-lg font-semibold text-gray-700">
//           {t("loading")}
//         </span>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <span className="text-lg font-semibold text-red-500">{error}</span>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <LanguageSwitcher />
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">
//         {t("dashboard")}
//       </h1>
//       <div className="flex justify-between mb-4">
//         <button
//           onClick={openAddForm}
//           className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
//         >
//           {t("add_product")}
//         </button>
//         <Search onSearch={handleSearch} />
//       </div>
//       <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
//         <table className="table-auto w-full border-collapse">
//           <thead className="bg-gray-200">
//             <tr>
//               <th className="px-4 py-2 border border-gray-300">{t("id")}</th>
//               <th className="px-4 py-2 border border-gray-300">{t("image")}</th>
//               <th className="px-4 py-2 border border-gray-300">{t("name")}</th>
//               <th className="px-4 py-2 border border-gray-300">
//                 {t("description")}
//               </th>
//               <th className="px-4 py-2 border border-gray-300">{t("price")}</th>
//               <th className="px-4 py-2 border border-gray-300">
//                 {t("actions")}
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentProducts.map((product) => (
//               <tr
//                 key={product.id}
//                 className="hover:bg-gray-100 transition duration-200"
//               >
//                 <td className="px-4 py-2 border border-gray-300 text-center">
//                   {product.id}
//                 </td>
//                 <td className="px-4 py-2 border border-gray-300 text-center">
//                   <img
//                     src={product.images[0]}
//                     alt={product.title}
//                     className="w-16 h-16 object-cover mx-auto rounded-md"
//                   />
//                 </td>
//                 <td className="px-4 py-2 border border-gray-300">
//                   {product.title}
//                 </td>
//                 <td className="px-4 py-2 border border-gray-300">
//                   {product.description}
//                 </td>
//                 <td className="px-4 py-2 border border-gray-300 text-center">
//                   ${product.price}
//                 </td>
//                 <td className="flex px-4 py-2 border-gray-300 text-center">
//                   <button
//                     onClick={() => handleDelete(product.id)}
//                     className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition duration-200 mr-2"
//                   >
//                     <FaTrashAlt className="text-white text-lg" />
//                   </button>
//                   <button
//                     onClick={() => openEditForm(product)}
//                     className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition duration-200"
//                   >
//                     <FaEdit className="text-white text-lg" />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={handlePageChange}
//       />

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//           <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
//             <h2 className="text-xl font-semibold mb-4">
//               {isEditing ? t("edit_product") : t("add_product")}
//             </h2>
//             <form onSubmit={handleFormSubmit}>
//               <div className="mb-4">
//                 <label className="block text-gray-700">{t("name")}</label>
//                 <input
//                   type="text"
//                   name="title"
//                   defaultValue={currentProduct?.title || ""}
//                   className="w-full border rounded px-3 py-2"
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">
//                   {t("description")}
//                 </label>
//                 <textarea
//                   name="description"
//                   defaultValue={currentProduct?.description || ""}
//                   className="w-full border rounded px-3 py-2"
//                   required
//                 ></textarea>
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">{t("price")}</label>
//                 <input
//                   type="number"
//                   name="price"
//                   defaultValue={currentProduct?.price || ""}
//                   className="w-full border rounded px-3 py-2"
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700">{t("image")}</label>
//                 <input
//                   type="file"
//                   name="image"
//                   accept="image/*"
//                   className="w-full border rounded px-3 py-2"
//                   onChange={(e) => {
//                     const file = e.target.files?.[0];
//                     if (file) {
//                       const reader = new FileReader();
//                       reader.onload = () => {
//                         setCurrentProduct((prev: any) => ({
//                           ...prev,
//                           images: [reader.result as string],
//                         }));
//                       };
//                       reader.readAsDataURL(file);
//                     }
//                   }}
//                 />
//               </div>
//               <div className="flex justify-end space-x-2">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
//                 >
//                   {t("cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
//                 >
//                   {isEditing ? t("update") : t("add")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminProduct;
