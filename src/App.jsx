import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Quiz from "./pages/Quiz";
import Footer from "./components/Footer";
import Signup from "./pages/Signup";
import DashboardLayout from "./layouts/DashboardLayout";
import PublicLayout from "./layouts/PublicLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import InstructorDashboard from "./pages/InstructorDashboard";
import Certificate from "./pages/Certificate";
import CourseDetails from "./pages/CourseDetails";
import CourseContent from "./pages/CourseContent";
import Welcome from "./pages/Welcome";
import About from "./pages/About";
import Contact from "./pages/Contact";
export default function App() {
  return (
    <div>
      <main>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/course/:id/content" element={<CourseContent />} />
            <Route path="/instructor" element={<InstructorDashboard />} />
            <Route path="/certificate/:id" element={<Certificate />} />
            <Route path="/quiz" element={<Quiz />} />
          </Route>
          <Route path="/welcome/*" element={<Welcome />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
