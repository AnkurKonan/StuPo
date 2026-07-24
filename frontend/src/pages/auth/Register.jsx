import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { register } from "../../api/auth";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await register(form);

            alert("Registration Successful");

            navigate("/login");

        }

        catch (err) {

            alert(
                err.response?.data?.detail ??
                "Registration Failed"
            );

        }

    }

    return (

        <div className="min-h-screen bg-[#d8dee8] flex items-center justify-center">

            <div className="w-[460px] border border-[#8ea9c1] bg-[#f5f5f5] shadow">

                <div className="h-10 bg-gradient-to-b from-[#4f93d2] to-[#2d6ea9] border-b border-[#1e4f7a] flex items-center px-4">

                    <GraduationCap
                        size={18}
                        className="text-white"
                    />

                    <span className="ml-2 text-white text-sm font-semibold">

                        StuPo Registration

                    </span>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="p-8"
                >

                    <table className="w-full">

                        <tbody>

                            <tr>

                                <td className="w-32 pb-4 text-sm font-medium text-gray-700">

                                    Full Name

                                </td>

                                <td className="pb-4">

                                    <input
                                        type="text"
                                        onChange={(e)=>
                                            setForm({
                                                ...form,
                                                name: e.target.value,
                                            })
                                        }
                                        className="w-full border border-[#7f9db9] bg-white px-2 py-1 text-sm outline-none"
                                    />

                                </td>

                            </tr>

                            <tr>

                                <td className="pb-4 text-sm font-medium text-gray-700">

                                    Email

                                </td>

                                <td className="pb-4">

                                    <input
                                        type="email"
                                        onChange={(e)=>
                                            setForm({
                                                ...form,
                                                email: e.target.value,
                                            })
                                        }
                                        className="w-full border border-[#7f9db9] bg-white px-2 py-1 text-sm outline-none"
                                    />

                                </td>

                            </tr>

                            <tr>

                                <td className="pb-4 text-sm font-medium text-gray-700">

                                    Password

                                </td>

                                <td className="pb-4">

                                    <input
                                        type="password"
                                        onChange={(e)=>
                                            setForm({
                                                ...form,
                                                password: e.target.value,
                                            })
                                        }
                                        className="w-full border border-[#7f9db9] bg-white px-2 py-1 text-sm outline-none"
                                    />

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <div className="flex justify-end gap-2 mt-6">

                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                            className="px-5 py-1 border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] text-sm"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="px-5 py-1 border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] text-sm"
                        >

                            Register

                        </button>

                    </div>

                    <div className="border-t border-gray-300 mt-8 pt-4 text-center text-xs text-gray-600">

                        Already have an account?

                        <Link
                            to="/login"
                            className="ml-1 text-[#005a9c] underline"
                        >

                            Login

                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

}
