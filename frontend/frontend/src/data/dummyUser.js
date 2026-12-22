import { getRole } from "./session";

// Role now comes from the login tab (student / teacher).
// For admin preview, run this in the browser console:
// localStorage.setItem("demoRole", "admin")
export const dummyUser = {
  get name() {
    return getRole() === "teacher" ? "Diwa" : getRole() === "admin" ? "Admin" : "Affrin";
  },
  email: "affrin@example.com",
  get role() {
    return getRole();
  },
};