/* eslint-disable @typescript-eslint/no-explicit-any */
import { addToCart } from "../../redux/slice/cartSlice";
import { useAuth } from "../../hooks/custom/useAuth";
const useProduct = () => {
    const { navigate, dispatch } = useAuth();
    const { isLoggedIn } = useAuth();
    const handleAddToCart = (product) => {
        if (!isLoggedIn) {
            navigate("/Login");
            return;
        }
        const cartProduct = {
            id: product.id,
            title: product.title,
            price: product.price,
            brand: product.brand,
            stock: product.stock,
            rating: product.rating,
            tags: product.tags,
            availabilityStatus: product.availabilityStatus,
            shippingInformation: product.shippingInformation,
            review: product.review,
            image: product.images[0] || "https://via.placeholder.com/150",
        };
        dispatch(addToCart(cartProduct));
    };
    return {
        handleAddToCart,
    };
};
export default useProduct;
