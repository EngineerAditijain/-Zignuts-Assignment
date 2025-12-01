// Login.tsx
import { TextField, Button, Paper, Typography, Snackbar, Alert } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { getUsers, setCurrentUser } from "../../utils/localStorage";
import { decrypt } from "../../utils/encryptor";
import styles from "./Login.module.css";

interface LoginForm {
    email: string;
    password: string;
}

interface SnackbarState {
    open: boolean;
    message: string;
    severity: "success" | "error";
}

export default function Login() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>();

    const [snackbar, setSnackbar] = useState<SnackbarState>({ open: false, message: "", severity: "success" });

    const handleClose = () => {
        setSnackbar((prev) => ({ ...prev, open: false }));
    };

    const onSubmit = (data: LoginForm) => {
        const users = getUsers();

        const existingUser = users.find((user: any) => user.email === data.email);

        if (!existingUser) {
            setSnackbar({
                open: true,
                message: "User with this email does not exist",
                severity: "error",
            });
            return;
        }

        const decryptedPassword = decrypt(existingUser.password);

        if (decryptedPassword !== data.password) {
            setSnackbar({
                open: true,
                message: "Incorrect password",
                severity: "error",
            });
            return;
        }

        setCurrentUser(existingUser);
        setSnackbar({
            open: true,
            message: "Login successful",
            severity: "success",
        });
        setTimeout(() => {
            setSnackbar((prev) => ({ ...prev, open: false }));
            navigate("/products");
        }, 2000);
    };

    return (
        <div className={styles.container}>
            <Paper className={styles.paper}>
                <Typography variant="h5" className={styles.title}>
                    Login
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                    <TextField
                        label="Email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^\S+@\S+$/i,
                                message: "Invalid email",
                            },
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        {...register("password", {
                            required: "Password is required",
                        })}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        fullWidth
                    />

                    <Button type="submit" variant="contained" fullWidth className={styles.button}>
                        Login
                    </Button>
                </form>

                <Typography className={styles.signupText}>
                    Don’t have an account?{" "}
                    <Link to="/signup" className={styles.signupLink}>
                        Sign Up
                    </Link>
                </Typography>
            </Paper>
            <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={handleClose} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                <Alert
                    onClose={handleClose}
                    severity={snackbar.severity}
                    sx={{
                        width: "100%",
                        fontSize: "1.25rem",
                        color: "white",
                        backgroundColor: "#333",
                        "& .MuiAlert-icon": {
                            color: "white",
                        },
                    }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </div>
    );
}
