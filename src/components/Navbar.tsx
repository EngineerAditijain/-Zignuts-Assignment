import { Button, Drawer, List, ListItem, ListItemButton, ListItemText, Box, IconButton, useTheme, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { logout, getCurrentUser } from "../utils/localStorage";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const user = getCurrentUser();

    const handleLogout = () => {
        logout();
        navigate("/");
        setOpen(false);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const drawerItems = [
        {
            text: "Edit Profile",
            onClick: () => {
                navigate("/edit-profile");
                handleDrawerClose();
            },
        },
        {
            text: "Change Password",
            onClick: () => {
                navigate("/change-password");
                handleDrawerClose();
            },
        },
        {
            text: "Logout",
            onClick: handleLogout,
        },
    ];

    return (
        <>
            <div className={styles.container}>
                <Link to="/products" className={styles.logo}>
                    MyStore
                </Link>

                <div className={styles.rightSection}>
                    {user && (
                        <>
                            {isMobile ? (
                                <IconButton onClick={() => setOpen(true)} className={styles.menuIcon}>
                                    <MenuIcon sx={{ color: "white" }} />
                                </IconButton>
                            ) : (
                                <>
                                    <div className={styles.userInfo}>
                                        <IconButton size="small" className={styles.profileIcon} onClick={() => navigate("/edit-profile")}>
                                            <PersonIcon />
                                        </IconButton>
                                        <p className={styles.userName}>
                                            {user.firstName} {user.lastName}
                                        </p>
                                    </div>

                                    <Button variant="contained" onClick={() => navigate("/edit-profile")}>
                                        Edit Profile
                                    </Button>

                                    <Button variant="outlined" color="inherit" onClick={() => navigate("/change-password")}>
                                        Change Password
                                    </Button>

                                    <Button variant="contained" color="error" onClick={handleLogout}>
                                        Logout
                                    </Button>
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>

            {isMobile && user && (
                <Drawer
                    anchor="right"
                    open={open}
                    onClose={handleDrawerClose}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: 250,
                            backgroundColor: "var(--dark)",
                            color: "white",
                        },
                    }}
                >
                    <Box sx={{ width: 250, paddingTop: 2 }}>
                        <List>
                            {drawerItems.map((item) => (
                                <ListItem key={item.text} disablePadding>
                                    <ListItemButton
                                        onClick={item.onClick}
                                        sx={{
                                            "&:hover": {
                                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                            },
                                        }}
                                    >
                                        <ListItemText primary={item.text} primaryTypographyProps={{ color: "white" }} />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </Drawer>
            )}
        </>
    );
}
