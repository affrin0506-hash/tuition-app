
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
import Home from "./pages/Home";
export default function App() {
  return (
    <div className="app min-h-screen flex flex-col bg-royal-950 text-slate-100">

      {/* Global Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="main flex-1 w-full">

        <Routes>
       <Route path="/" element={<Home />} />

          <Route path="/classes" element={<ClassList />} />
          <Route path="/classes/:id" element={<ClassDetail />} />
          <Route path="/create-class" element={<CreateClass />} />
          <Route path="/my-classes" element={<MyClasses />} />

          <Route path="/receipt/:id" element={<Receipt />} />
          <Route path="/payments" element={<PaymentHistory />} />

          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/previous" element={<Previous />} />

          <Route path="/my-courses" element={<MyCourses />} />
          <Route
            path="/my-courses/:id/students"
            element={<CourseStudents />}
          />
          <Route
            path="/my-courses/:id/schedule"
            element={<ScheduleSession />}
          />

          <Route path="/attendance" element={<Attendance />} />
          <Route path="/room/:id" element={<VideoRoom />} />

          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />

          <Route path="/admin" element={<Admin />} />

          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund" element={<Refund />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
