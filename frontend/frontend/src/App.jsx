import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RequireLogin from "./components/RequireLogin";
import Login from "./pages/Login";
import StudentRegister from "./pages/StudentRegister";
import Dashboard from "./pages/Dashboard";
import ClassList from "./pages/ClassList";
import ClassDetail from "./pages/ClassDetail";
import CreateClass from "./pages/CreateClass";
import MyClasses from "./pages/MyClasses";
import Receipt from "./pages/Receipt";
import PaymentHistory from "./pages/PaymentHistory";
import Upcoming from "./pages/Upcoming";
import Previous from "./pages/Previous";
import MyCourses from "./pages/MyCourses";
import CourseStudents from "./pages/CourseStudents";
import ScheduleSession from "./pages/ScheduleSession";
import Attendance from "./pages/Attendance";
import VideoRoom from "./pages/VideoRoom";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Admin from "./pages/Admin";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Refund from "./pages/Refund";
import NotFound from "./pages/NotFound";

const guard = (page) => <RequireLogin>{page}</RequireLogin>;

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<StudentRegister />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund" element={<Refund />} />

          {/* Needs login */}
          <Route path="/" element={guard(<Dashboard />)} />
          <Route path="/classes" element={guard(<ClassList />)} />
          <Route path="/classes/:id" element={guard(<ClassDetail />)} />
          <Route path="/create-class" element={guard(<CreateClass />)} />
          <Route path="/my-classes" element={guard(<MyClasses />)} />
          <Route path="/receipt/:id" element={guard(<Receipt />)} />
          <Route path="/payments" element={guard(<PaymentHistory />)} />
          <Route path="/upcoming" element={guard(<Upcoming />)} />
          <Route path="/previous" element={guard(<Previous />)} />
          <Route path="/my-courses" element={guard(<MyCourses />)} />
          <Route path="/my-courses/:id/students" element={guard(<CourseStudents />)} />
          <Route path="/my-courses/:id/schedule" element={guard(<ScheduleSession />)} />
          <Route path="/attendance" element={guard(<Attendance />)} />
          <Route path="/room/:id" element={guard(<VideoRoom />)} />
          <Route path="/profile" element={guard(<Profile />)} />
          <Route path="/profile/edit" element={guard(<EditProfile />)} />
          <Route path="/admin" element={guard(<Admin />)} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}