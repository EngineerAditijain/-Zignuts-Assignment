import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Typography } from "@mui/material";
import styles from "./ProductDetails.module.css";
import Navbar from "../../components/Navbar";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState<any>(null);

    useEffect(() => {
        fetchProduct();
    }, []);

    const fetchProduct = async () => {
        try {
            const res = await axios.get(`https://dummyjson.com/products/${id}`);
            setProduct(res.data);
        } catch (error) {
            console.error(error);
        }
    };
    console.log("product", product);

    return (
        <div className={styles.parentWrapper}>
            <div className={styles.navbarWrapper}>
                <Navbar />
            </div>
            <div className={styles.main}>
                {!product ? (
                    <p className={styles.loading}>Loading...</p>
                ) : (
                    <>
                        <Typography variant="h3" className={styles.title}>
                            {product.title}
                        </Typography>
                        <div className={styles.detailsContainer}>
                            <div className={styles.card}>
                                <div className={styles.grid}>
                                    <div className={styles.imageWrapper}>
                                        <img src={product.thumbnail} alt={product.title} className={styles.image} />
                                    </div>
                                    <div className={styles.details}>
                                        <Typography variant="body1" className={styles.description}>
                                            {product.description}
                                        </Typography>
                                        <div className={styles.infoGrid}>
                                            <Typography variant="body2">
                                                <span className={styles.label}>Category: {product.category}</span>
                                            </Typography>
                                            <Typography variant="body2">
                                                <span className={styles.label}>Brand: {product.brand}</span>
                                            </Typography>
                                            <Typography variant="body2">
                                                <span className={styles.label}>Rating: {product.rating}/5 </span>
                                            </Typography>
                                            <Typography variant="body2">
                                                <span className={styles.label}>Stock: {product.stock} available </span>
                                            </Typography>
                                            <Typography variant="h5" className={styles.price}>
                                                ₹{product.price}
                                            </Typography>
                                            <div className={styles.discountWrapper}>
                                                <Typography variant="body1" className={styles.discount}>
                                                    Discount: {product.discountPercentage}% off
                                                </Typography>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
