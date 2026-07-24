import {
    LayoutDashboard,
    Users,
    GraduationCap,
    ClipboardList,
    CalendarDays,
    BookOpen,
    FileBarChart2,
    School,
    Table2,
    ClipboardCheck,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        link: "/dashboard",
    },
    {
        title: "Students",
        icon: Users,
        link: "/students",
    },
    {
        title: "Subjects",
        icon: BookOpen,
        link: "/subjects",
    },
    {
        title: "Marks",
        icon: GraduationCap,
        link: "/marks",
    },
    {
        title: "Attendance",
        icon: ClipboardCheck,
        link: "/attendance",
    },
    {
        title: "Exams",
        icon: ClipboardList,
        link: "/exams",
    },
    {
        title: "Timetable",
        icon: Table2,
        link: "/timetable",
    },
    {
        title: "Analytics",
        icon: FileBarChart2,
        link: "/analytics",
        disabled: true,
    },
];

export default function Sidebar() {

    return (

        <aside className="w-64 border-r border-[#7f9db9] bg-[#edf2f8] flex flex-col">

            {/* Logo */}

            <div className="h-14 bg-gradient-to-b from-[#2f73c8] to-[#1d4f93] border-b border-[#6b88b3] flex items-center px-4">

                <School
                    size={24}
                    className="text-white"
                />

                <span className="ml-3 text-white font-bold text-lg">

                    StuPo

                </span>

            </div>

            {/* Navigation */}

            <div className="flex-1 overflow-y-auto">

                {menu.map((item) => {

                    const Icon = item.icon;

                    if (item.disabled) {

                        return (

                            <div
                                key={item.title}
                                className="flex items-center gap-3 px-4 h-10 text-[13px] border-b border-[#d5dce6] text-gray-500 cursor-not-allowed bg-[#f3f5f8]"
                            >

                                <Icon size={18} />

                                <span>

                                    {item.title}

                                </span>

                                <span className="ml-auto text-[10px] text-orange-600">

                                    SOON

                                </span>

                            </div>

                        );

                    }

                    return (

                        <NavLink
                            key={item.link}
                            to={item.link}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 h-10 text-[13px] border-b border-[#d5dce6]
                                ${
                                    isActive
                                        ? "bg-gradient-to-b from-[#cfe5ff] to-[#a9c8ef] border-l-4 border-l-[#2f73c8] font-bold text-[#1b4c88]"
                                        : "hover:bg-[#dce9f8] text-[#2f2f2f]"
                                }`
                            }
                        >

                            <Icon size={18} />

                            {item.title}

                        </NavLink>

                    );

                })}

            </div>

            {/* Footer */}

            <div className="border-t border-[#b7c5d5] bg-[#dde6ef] p-3 text-center">

                <div className="text-xs font-semibold text-[#23476e]">

                    StuPo v1.0

                </div>

                <div className="text-[11px] text-gray-600 mt-1">

                    Student Performance Analytics

                </div>

            </div>

        </aside>

    );

}
