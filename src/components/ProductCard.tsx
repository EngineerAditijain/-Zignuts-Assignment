// ProductCard.tsx
import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import styles from "./ProductCard.module.css";

interface ProductProps {
    product: any;
}

export default function ProductCard({ product }: ProductProps) {
    const navigate = useNavigate();

    return (
        <Card className={styles.card}>
            <CardMedia component="img" height="150" image={product.thumbnail} alt={product.title} style={{ objectFit: "contain" }} />

            <CardContent className={styles.content}>
                <Typography variant="h6" className={styles.title}>
                    {product.title}
                </Typography>

                <Typography variant="body2" className={styles.detail}>
                    Category: {product.category}
                </Typography>

                <Typography variant="body2" className={styles.detail}>
                    Brand: {product.brand}
                </Typography>

                <Typography variant="body2" className={styles.detail}>
                    Rating: {product.rating} ⭐
                </Typography>

                <Typography variant="body1" className={styles.price}>
                    ₹{product.price}
                </Typography>

                <Typography variant="body2" className={styles.discount}>
                    Discount: {product.discountPercentage}%
                </Typography>

                <Button fullWidth variant="contained" className={styles.button} onClick={() => navigate(`/products/${product.id}`)}>
                    View Details
                </Button>
            </CardContent>
        </Card>
    );
}
