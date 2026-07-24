import {
    Bell,
    HelpCircle,
    Search,
    User,
} from "lucide-react";

export default function Topbar() {

    return (

        <header className="h-12 bg-gradient-to-b from-[#2d73c7] via-[#2765b0] to-[#1c4f92] border-b border-[#4b6e9b] flex items-center justify-between px-4">

            {/* Left */}

            <div className="flex items-center gap-3">

                <img
                    src="/vmware-logo.png"
                    alt="Logo"
                    className="w-6 h-6"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />

                <span className="text-white font-bold text-[18px] tracking-wide">

                    StuPo

                </span>

                <span className="text-blue-100 text-xs">

                    Student Performance Analytics Platform

                </span>

            </div>

            {/* Right */}

            <div className="flex items-center gap-4">

                {/* Search */}

                <div className="relative">

                    <Search
                        size={14}
                        className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                        placeholder="Search..."
                        className="h-7 w-48 pl-7 pr-2 text-xs bg-white border border-[#6c86a5] outline-none"
                    />

                </div>

                <HelpCircle
                    size={18}
                    className="text-white cursor-pointer"
                />

                <Bell
                    size={18}
                    className="text-white cursor-pointer"
                />

                <div className="flex items-center gap-2 border-l border-blue-300 pl-4">

                    <div className="w-7 h-7 rounded-full bg-[#d8d8d8] border flex items-center justify-center">

                        <User size={15} />

                    </div>

                    <div className="leading-tight">

                        <div className="text-white text-xs font-semibold">

                            Teacher

                        </div>

                        <div className="text-blue-100 text-[10px]">

                            teacher@example.com

                        </div>

                    </div>

                </div>

            </div>

        </header>

    );

}
