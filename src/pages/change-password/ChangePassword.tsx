import { Paper, TextField, Button, Typography, Snackbar, Alert } from "@mui/material";
import { useForm } from "react-hook-form";
import { getCurrentUser, getUsers, saveUsers, setCurrentUser } from "../../utils/localStorage";
import { encrypt, decrypt } from "../../utils/encryptor";
import { isValidPassword } from "../../utils/passwordValidator";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import styles from "./ChangePassword.module.css";

interface FormValues {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export default function ChangePassword() {
    const navigate = useNavigate();
    const user = getCurrentUser();
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [severity, setSeverity] = useState<"success" | "error">("success");
    const { register, handleSubmit } = useForm<FormValues>();

    const handleClose = () => {
        setOpen(false);
    };

    const onSubmit = (data: FormValues) => {
        const decryptedPassword = decrypt(user.password);
        if (decryptedPassword !== data.currentPassword) {
            setMessage("Current password is incorrect");
            setSeverity("error");
            setOpen(true);
            return;
        }
        if (data.newPassword !== data.confirmPassword) {
            setMessage("Passwords do not match");
            setSeverity("error");
            setOpen(true);
            return;
        }
        if (!isValidPassword(data.newPassword)) {
            setMessage("Password must be 8-32 characters and contain uppercase, lowercase, number and special character");
            setSeverity("error");
            setOpen(true);
            return;
        }
        const users = getUsers();
        const updatedUsers = users.map((u: any) => {
            if (u.email === user.email) {
                return { ...u, password: encrypt(data.newPassword) };
            }
            return u;
        });
        const updatedCurrentUser = {
            ...user,
            password: encrypt(data.newPassword),
        };
        saveUsers(updatedUsers);
        setCurrentUser(updatedCurrentUser);
        setMessage("Password updated successfully");
        setSeverity("success");
        setOpen(true);
        setTimeout(() => navigate("/"), 2000);
    };

    return (
        <div className={styles.parentWrapper}>
            <div className={styles.navbarWrapper}>
                <Navbar />
            </div>
            <div className={styles.main}>
                <div className={styles.header}>
                    <Typography variant="h5" className={styles.title}>
                        Change Password
                    </Typography>
                </div>
                <div className={styles.formContainer}>
                    <Paper className={styles.paper}>
                        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                            <TextField type="password" label="Current Password" fullWidth {...register("currentPassword")} />
                            <TextField type="password" label="New Password" fullWidth {...register("newPassword")} />
                            <TextField type="password" label="Confirm New Password" fullWidth {...register("confirmPassword")} />
                            <Button variant="contained" type="submit" fullWidth className={styles.button}>
                                Update Password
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
