import { Routes, Route } from "react-router-dom";

import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";

import Dashboard from "./pages/dashboard/Dashboard";

import Students from "./pages/students/Students";
import Subjects from "./pages/subjects/Subject";
import Marks from "./pages/marks/Marks";
import Attendance from "./pages/attendance/Attendance";
import Exams from "./pages/exams/Exams";
// import Analytics from "./pages/analytics/Analytics";
import Timetable from "./pages/timetable/Timetable";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Register />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/students"
                element={
                    <ProtectedRoute>
                        <Students />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/subjects"
                element={
                    <ProtectedRoute>
                        <Subjects />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/marks"
                element={
                    <ProtectedRoute>
                        <Marks />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/attendance"
                element={
                    <ProtectedRoute>
                        <Attendance />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/exams"
                element={
                    <ProtectedRoute>
                        <Exams />
                    </ProtectedRoute>
                }
            />

            {/*

            <Route
                path="/analytics"
                element={
                    <ProtectedRoute>
                        <Analytics />
                    </ProtectedRoute>
                }
            />

            */}

            <Route
                path="/timetable"
                element={
                    <ProtectedRoute>
                        <Timetable />
                    </ProtectedRoute>
                }
            />

        </Routes>

    );

}
