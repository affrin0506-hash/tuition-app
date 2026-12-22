// Demo login state (no backend). Replace with real auth later.
export const isLoggedIn = () => localStorage.getItem("demoLoggedIn") === "true";

export const setLoggedIn = (value) =>
  value
    ? localStorage.setItem("demoLoggedIn", "true")
    : (localStorage.removeItem("demoLoggedIn"), localStorage.removeItem("demoRole"));

export const setRole = (role) => localStorage.setItem("demoRole", role);
export const getRole = () => localStorage.getItem("demoRole") || "student";