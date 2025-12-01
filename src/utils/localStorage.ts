export const getUsers = () => {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: any[]) => {
    localStorage.setItem("users", JSON.stringify(users));
};

export const setCurrentUser = (user: any) => {
    localStorage.setItem("currentUser", JSON.stringify(user));
};

export const getCurrentUser = () => {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
};

export const logout = () => {
    localStorage.removeItem("currentUser");
};
