import { useForm } from "react-hook-form";
import { Paper, TextField, Button, Typography, Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getCurrentUser, getUsers, saveUsers, setCurrentUser } from "../../utils/localStorage";
import Navbar from "../../components/Navbar";
import styles from "./EditProfile.module.css";

interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
}

export default function EditProfile() {
    const navigate = useNavigate();
    const user = getCurrentUser();
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [severity, setSeverity] = useState<"success" | "error">("success");
    const { register, handleSubmit } = useForm<FormValues>({
        defaultValues: {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            mobile: user.mobile,
        },
    });

    const handleClose = () => {
        setOpen(false);
    };

    const onSubmit = (data: FormValues) => {
        const users = getUsers();
        // Check email if changed
        const emailExists = users.some((u: any) => u.email === data.email && u.email !== user.email);
        if (emailExists) {
            setMessage("Email already exists");
            setSeverity("error");
            setOpen(true);
            return;
        }
        const updatedUser = { ...user, ...data };
        const updatedUsers = users.map((u: any) => (u.email === user.email ? updatedUser : u));
        saveUsers(updatedUsers);
        setCurrentUser(updatedUser);
        setMessage("Profile updated successfully");
        setSeverity("success");
        setOpen(true);
        setTimeout(() => navigate("/products"), 1000);
    };

    return (
        <div className={styles.parentWrapper}>
            <div className={styles.navbarWrapper}>
                <Navbar />
            </div>
            <div className={styles.main}>
                <div className={styles.header}>
                    <Typography variant="h5" className={styles.title}>
                        Edit Profile
                    </Typography>
                </div>
                <div className={styles.formContainer}>
                    <Paper className={styles.paper}>
                        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                            <TextField fullWidth label="First Name" {...register("firstName")} />
                            <TextField fullWidth label="Last Name" {...register("lastName")} />
                            <TextField fullWidth label="Email" {...register("email")} />
                            <TextField fullWidth label="Mobile" {...register("mobile")} />
                            <Button variant="contained" fullWidth className={styles.button} type="submit">
                                Update Profile
                            </Button>
                        </form>
                    </Paper>
                </div>
                <Snackbar open={open} autoHideDuration={3000} onClose={handleClose} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                    <Alert
                        onClose={handleClose}
                        severity={severity}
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
                        {message}
                    </Alert>
                </Snackbar>
            </div>
        </div>
    );
}
