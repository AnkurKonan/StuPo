import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Students from "../pages/students/Students";
import Subjects from "../pages/subjects/Subjects";
import Marks from "../pages/marks/Marks";
import Attendance from "../pages/attendance/Attendance";
import Exams from "../pages/exams/Exams";
import Timetable from "../pages/timetable/Timetable";
import Analytics from "../pages/analytics/Analytics";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/students"
                element={<Students />}
            />

            <Route
                path="/subjects"
                element={<Subjects />}
            />

            <Route
                path="/marks"
                element={<Marks />}
            />

            <Route
                path="/attendance"
                element={<Attendance />}
            />

            <Route
                path="/exams"
                element={<Exams />}
            />

            <Route
                path="/timetable"
                element={<Timetable />}
            />

            <Route
                path="/analytics"
                element={<Analytics />}
            />

        </Routes>

    );

}
