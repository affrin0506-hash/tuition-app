import { useAuth } from "../context/AuthContext";
import Dashboard from "./Dashboard";
import Landing from "./Landing";

export default function Home() {
  const { user } = useAuth();
  return user ? <Dashboard /> : <Landing />;
}