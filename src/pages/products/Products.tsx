// Products.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import Pagination from "../../components/Pagination";
import styles from "./Products.module.css";

export default function Products() {
    const [products, setProducts] = useState<any[]>([]);
    const [totalPages, setTotalPages] = useState(0);
    const [page, setPage] = useState(1);
    const limit = 10;

    useEffect(() => {
        fetchProducts(page);
    }, [page]);

    const fetchProducts = async (currentPage: number) => {
        const skip = (currentPage - 1) * limit;
        try {
            const res = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
            setProducts(res.data.products);
            setTotalPages(Math.ceil(res.data.total / limit));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className={styles.parentWrapper}>
            <div className={styles.navbarWrapper}>
                <Navbar />
            </div>
            <div className={styles.main}>
                <h1 className={styles.title}>Product Listing</h1>
                <div className={styles.gridContainer}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className={styles.paginationWrapper}>
                    <Pagination total={totalPages} page={page} onChange={(value) => setPage(value)} />
                </div>
            </div>
        </div>
    );
}
