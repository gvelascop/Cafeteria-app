import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    getProducts,
    createProduct,
    deleteProduct
} from "../services/productService";


const ProductContext = createContext(null);


export function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    async function loadProducts() {

        try {

            setLoading(true);
            setError("");

            const data = await getProducts();

            setProducts(data);

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }

    }


    useEffect(() => {

        loadProducts();

    }, []);


    async function addProduct(product) {

        try {

            setError("");

            const newProduct =
                await createProduct(product);

            setProducts((currentProducts) => [
                ...currentProducts,
                newProduct
            ]);

            return newProduct;

        } catch (error) {

            setError(error.message);

            throw error;

        }

    }


    async function removeProduct(id) {

        try {

            setError("");

            await deleteProduct(id);

            setProducts((currentProducts) =>
                currentProducts.filter(
                    (product) => product.id !== id
                )
            );

        } catch (error) {

            setError(error.message);

            throw error;

        }

    }


    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
                loadProducts,
                addProduct,
                removeProduct
            }}
        >

            {children}

        </ProductContext.Provider>
    );
}


export function useProducts() {

    const context = useContext(ProductContext);

    if (!context) {

        throw new Error(
            "useProducts debe utilizarse dentro de ProductProvider"
        );

    }

    return context;
}