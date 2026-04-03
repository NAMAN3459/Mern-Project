import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";

import AdminPage from "./pages/admin/AdminPage";
import TeachersPage from "./pages/admin/TeachersPage";
import StudentsPage from "./pages/admin/StudentsPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student" element={<StudentDashboard />} /> 

        <Route path="/admin/dashboard" element={<AdminPage />} />
        <Route path="/admin/teachers" element={<TeachersPage />} />
        <Route path="/admin/students" element={<StudentsPage />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;