import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthContext } from "./context/authContext";
import AuthProvider from "./context/authContext";

import Login from "./pages/Login";
import FacultyDashboard from "/pages/FacultyDashboard";
import FacultyChoices from "./pages/FacultyChoices";
import ViewAllotments from "./pages/ViewAllotments";
import AdminDashboard from "./pages/AdminDashboard";
import ManageCourses from "./pages/ManageCourses";
import RunAllotment from "./pages/RunAllotment";
import ProtectedRoute from "/components/ProtectedRoute";

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Login/>} />

          {/* Faculty */}
          <Route path="/faculty" element={<ProtectedRoute><FacultyDashboard/></ProtectedRoute>} />
          <Route path="/faculty/choices" element={<ProtectedRoute><FacultyChoices/></ProtectedRoute>} />
          <Route path="/faculty/allotments" element={<ProtectedRoute><ViewAllotments/></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute role="Admin"><AdminDashboard/></ProtectedRoute>} />
          <Route path="/admin/courses" element={<ProtectedRoute role="Admin"><ManageCourses/></ProtectedRoute>} />
          <Route path="/admin/run" element={<ProtectedRoute role="Admin"><RunAllotment/></ProtectedRoute>} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
