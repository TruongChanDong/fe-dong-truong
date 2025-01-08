var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { fetchProduct } from "../../api/productApi";
export const useProductDetails = (productId) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        if (!productId) {
            setError("Invalid product ID");
            setLoading(false);
            return;
        }
        const fetchProductData = () => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const data = yield fetchProduct(productId);
                setProduct(data);
            }
            catch (err) {
                setError(err.message || "Failed to fetch product details");
            }
            finally {
                setLoading(false);
            }
        });
        fetchProductData();
    }, [productId]);
    return { product, loading, error };
};
