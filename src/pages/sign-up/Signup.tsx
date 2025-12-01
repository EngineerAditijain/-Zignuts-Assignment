// Signup.tsx
import { TextField, Button, Paper, Typography, Snackbar, Alert } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { getUsers, saveUsers } from "../../utils/localStorage";
import { encrypt } from "../../utils/encryptor";
import { isValidPassword } from "../../utils/passwordValidator";
import styles from "./Signup.module.css";

interface SignupForm {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    password: string;
    confirmPassword: string;
}

interface SnackbarState {
    open: boolean;
    message: string;
    severity: "success" | "error";
}

export default function Signup() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<SignupForm>();

    const [snackbar, setSnackbar] = useState<SnackbarState>({ open: false, message: "", severity: "success" });

    const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
        console.log("event", event);

        if (reason === "clickaway") {
            return;
        }

        const currentSeverity = snackbar.severity;
        setSnackbar((prev) => ({ ...prev, open: false }));

        if (currentSeverity === "success") {
            navigate("/");
        }
    };

    const onSubmit = (data: SignupForm) => {
        const users = getUsers();

        // check if email already exists
        const isUserExist = users.find((user: any) => user.email === data.email);

        if (isUserExist) {
            setSnackbar({
                open: true,
                message: "User with this email already exists",
                severity: "error",
            });
            return;
        }

        if (!isValidPassword(data.password)) {
            setSnackbar({
                open: true,
                message: "Password must be 8-32 characters, include uppercase, lowercase, number & special character.",
                severity: "error",
            });
            return;
        }

        const encryptedPassword = encrypt(data.password);

        const newUser = {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            mobile: data.mobile,
            password: encryptedPassword,
        };

        users.push(newUser);
        saveUsers(users);

        setSnackbar({
            open: true,
            message: "Signup successful",
            severity: "success",
        });
    };

    return (
        <div className={styles.container}>
            <Paper className={styles.paper}>
                <Typography variant="h5" className={styles.title}>
                    Create Account
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                    <TextField
                        label="First Name"
                        {...register("firstName", { required: "First name is required" })}
                        error={!!errors.firstName}
                        helperText={errors.firstName?.message}
                        fullWidth
                    />

                    <TextField
                        label="Last Name"
                        {...register("lastName", { required: "Last name is required" })}
                        error={!!errors.lastName}
                        helperText={errors.lastName?.message}
                        fullWidth
                    />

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
                        label="Mobile"
                        {...register("mobile", {
                            required: "Mobile is required",
                            minLength: { value: 10, message: "Minimum 10 digits" },
                        })}
                        error={!!errors.mobile}
                        helperText={errors.mobile?.message}
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        {...register("password", { required: "Password is required" })}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        fullWidth
                    />

                    <TextField
                        label="Confirm Password"
                        type="password"
                        {...register("confirmPassword", {
                            required: "Confirm your password",
                            validate: (value) => value === watch("password") || "Passwords do not match",
                        })}
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword?.message}
                        fullWidth
                    />

                    <div className={styles.buttonContainer}>
                        <Button type="submit" variant="contained" fullWidth className={styles.button}>
                            Sign Up
                        </Button>
                    </div>
                </form>

                <Typography className={styles.loginText}>
                    Already have an account?{" "}
                    <Link to="/" className={styles.loginLink}>
                        Login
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
