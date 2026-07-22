import { useNavigate } from "react-router-dom";

export default function Navbar(){

    const navigate = useNavigate();

    function logout(){

        localStorage.removeItem("token");

        navigate("/login");

    }

    return(

        <header className="h-20 bg-slate-900 border-b border-slate-800 flex justify-between items-center px-8">

            <h2 className="text-2xl font-bold">

                Student Performance Analytics

            </h2>

            <button

                onClick={logout}

                className="bg-red-600 px-5 py-2 rounded"

            >

                Logout

            </button>

        </header>

    );

}
