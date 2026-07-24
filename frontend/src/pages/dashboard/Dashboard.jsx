import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {Users, BookOpen, GraduationCap, ClipboardCheck, CalendarDays, Table2, BarChart3, Plus,} from "lucide-react";
import { getDashboard } from "../../api/dashboard";
export default function Dashboard() {
    const [stats, setStats] = useState({
        total_students: 0,
        total_subjects: 0,
        total_classes: 0,
        total_sections: 0,
        average_marks: 0,
        attendance: 0,
    });
    useEffect(() => {
        async function loadDashboard() {
            try {
                const data = await getDashboard();
                setStats(data);
            } catch (err) {
                console.error(err);
            }
        }
        loadDashboard();
    }, []);
    const modules = [

        {
            title: "Students",
            icon: <Users size={18} />,
            path: "/students",
            description: "Student Records",
            status: "Available",
        },

        {
            title: "Subjects",
            icon: <BookOpen size={18} />,
            path: "/subjects",
            description: "Subject Management",
            status: "Available",
        },

        {
            title: "Marks",
            icon: <GraduationCap size={18} />,
            path: "/marks",
            description: "Marks & Grades",
            status: "Available",
        },

        {
            title: "Attendance",
            icon: <ClipboardCheck size={18} />,
            path: "/attendance",
            description: "Attendance Register",
            status: "Available",
        },

        {
            title: "Exams",
            icon: <CalendarDays size={18} />,
            path: "/exams",
            description: "Exam Management",
            status: "Available",
        },

        {
            title: "Timetable",
            icon: <Table2 size={18} />,
            path: "/timetable",
            description: "Class Timetable",
            status: "Available",
        },

        {
            title: "Analytics",
            icon: <BarChart3 size={18} />,
            path: "/analytics",
            description: "Performance Analytics",
            status: "Coming Soon",
        },

    ];

    return (

        <div className="space-y-5">
        {/* Dashboard Summary */}

        <div className="border border-[#7b8ca3] bg-white">

            <div className="h-8 flex items-center px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                <span className="text-[13px] font-bold text-[#23476e]">
                    Dashboard Summary
                </span>

            </div>

            <div className="grid grid-cols-4">

                <div className="border-r p-5 text-center">

                    <div className="text-[11px] uppercase text-gray-500">
                        Students
                    </div>

                    <div className="text-4xl font-bold text-[#1f5c9c] mt-2">
                        {stats.total_students}
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        Registered Students
                    </div>

                </div>

                <div className="border-r p-5 text-center">

                    <div className="text-[11px] uppercase text-gray-500">
                        Subjects
                    </div>

                    <div className="text-4xl font-bold text-[#1f5c9c] mt-2">
                        {stats.total_subjects}
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        Active Subjects
                    </div>

                </div>

                <div className="border-r p-5 text-center">

                    <div className="text-[11px] uppercase text-gray-500">
                        Classes
                    </div>

                    <div className="text-4xl font-bold text-[#1f5c9c] mt-2">
                        {stats.total_classes}
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        Different Classes
                    </div>
                </div>
                <div className="p-5 text-center">
                    <div className="text-[11px] uppercase text-gray-500">
                        Sections
                    </div>
                    <div className="text-4xl font-bold text-[#1f5c9c] mt-2">
                        {stats.total_sections}
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        Active Sections
                    </div>

                </div>

            </div>

        </div>
        {/* System Modules */}

        <div className="border border-[#7b8ca3] bg-white">

            <div className="h-8 flex items-center justify-between px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                <span className="text-[13px] font-bold text-[#23476e]">
                    System Modules
                </span>

                <span className="text-xs text-gray-500">
                    {modules.length} Modules
                </span>

            </div>

            <table className="w-full text-sm">

                <thead>

                    <tr className="bg-[#eef3f8] border-b">

                        <th className="text-left px-4 py-2">
                            Module
                        </th>

                        <th className="text-left px-4 py-2">
                            Description
                        </th>

                        <th className="text-center px-4 py-2">
                            Status
                        </th>

                        <th className="text-center px-4 py-2">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {modules.map((module) => (

                        <tr
                            key={module.title}
                            className="border-b hover:bg-[#eef5ff]"
                        >

                            <td className="px-4 py-3">

                                <div className="flex items-center gap-3">

                                    <div className="w-8 h-8 rounded bg-[#d9ebff] flex items-center justify-center text-[#1f5c9c]">

                                        {module.icon}

                                    </div>

                                    <span className="font-medium">
                                        {module.title}
                                    </span>

                                </div>

                            </td>

                            <td className="px-4 text-gray-600">

                                {module.description}

                            </td>

                            <td className="text-center">

                                {module.status === "Available" ? (

                                    <span className="inline-block rounded bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold">

                                        Available

                                    </span>

                                ) : (

                                    <span className="inline-block rounded bg-orange-100 text-orange-700 px-3 py-1 text-xs font-semibold">

                                        Coming Soon

                                    </span>

                                )}

                            </td>

                            <td className="text-center">

                                {module.status === "Available" ? (

                                    <Link
                                        to={module.path}
                                        className="inline-flex items-center gap-2 rounded border border-[#7b8ca3] bg-gradient-to-b from-white to-[#d8d8d8] px-3 py-1 hover:from-[#ffffff] hover:to-[#c8d9ef]"
                                    >

                                        <Plus size={14} />

                                        Open

                                    </Link>

                                ) : (

                                    <button
                                        disabled
                                        className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-gray-400 cursor-not-allowed"
                                    >

                                        Locked

                                    </button>

                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
        </div>
        );
}
