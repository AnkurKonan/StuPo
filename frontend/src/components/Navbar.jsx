import { useNavigate } from "react-router-dom";

export default function Navbar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/login");

    }

    return (

        <header className="h-12 border-b border-[#5f83b3] bg-gradient-to-b from-[#2f73c8] via-[#2a67b4] to-[#1e4d8d] flex items-center justify-between px-4 shadow">

            <div className="flex items-center gap-3">

                <div className="w-6 h-6 rounded-sm bg-gradient-to-b from-yellow-300 to-yellow-500 border border-yellow-700 flex items-center justify-center text-[11px] font-bold text-black">

                    ▮

                </div>

                <div>

                    <h1 className="text-white text-[18px] font-bold tracking-wide">

                        StuPo

                    </h1>

                    <p className="text-[10px] text-blue-100 -mt-1">

                        Student Performance Analytics Platform

                    </p>

                </div>

            </div>

            <div className="flex items-center gap-5">

                <span className="text-[12px] text-white">

                    Teacher
                </span>

                <button
                    onClick={logout}
                    className="px-4 py-1 text-[12px] font-semibold bg-gradient-to-b from-[#efefef] to-[#cfcfcf] border border-[#6c6c6c] rounded-sm text-black hover:from-white hover:to-[#dcdcdc]"
                >
                    Logout
                </button>

            </div>

        </header>

    );

}
