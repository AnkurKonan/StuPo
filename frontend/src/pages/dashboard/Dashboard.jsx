import { Link } from "react-router-dom";
import {
    Users,
    BookOpen,
    ClipboardCheck,
    GraduationCap,
    CalendarDays,
    BarChart3,
} from "lucide-react";

export default function Dashboard() {

    const cards = [
        {
            title: "Students",
            icon: <Users size={32} />,
            path: "/students",
            color: "from-cyan-500 to-blue-600",
        },
        {
            title: "Subjects",
            icon: <BookOpen size={32} />,
            path: "/subjects",
            color: "from-purple-500 to-indigo-600",
        },
        {
            title: "Marks",
            icon: <GraduationCap size={32} />,
            path: "/marks",
            color: "from-green-500 to-emerald-600",
        },
        {
            title: "Attendance",
            icon: <ClipboardCheck size={32} />,
            path: "/attendance",
            color: "from-orange-500 to-red-500",
        },
        {
            title: "Exams",
            icon: <CalendarDays size={32} />,
            path: "/exams",
            color: "from-pink-500 to-rose-600",
        },
        {
            title: "Analytics",
            icon: <BarChart3 size={32} />,
            path: "/analytics",
            color: "from-yellow-500 to-amber-600",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-5xl font-bold mb-3">
                StuPo Dashboard
            </h1>

            <p className="text-slate-400 mb-10">
                Student Performance Analytics Platform
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                {cards.map((card) => (

                    <Link
                        key={card.title}
                        to={card.path}
                        className={`rounded-2xl p-8 bg-gradient-to-r ${card.color} hover:scale-105 transition`}
                    >

                        <div className="mb-6">
                            {card.icon}
                        </div>

                        <h2 className="text-2xl font-bold">
                            {card.title}
                        </h2>

                        <p className="mt-2 text-white/80">
                            Open {card.title} Module
                        </p>

                    </Link>

                ))}

            </div>

        </div>
    );
}
