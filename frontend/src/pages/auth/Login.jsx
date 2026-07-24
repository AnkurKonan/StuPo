import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

import { login } from "../../api/auth";

export default function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const data = await login(form);

            localStorage.setItem(
                "token",
                data.access_token
            );

            navigate("/dashboard");

        }

        catch (err) {

            alert(
                err.response?.data?.detail ??
                "Invalid Email or Password"
            );

        }

    }

    return (

        <div className="min-h-screen bg-[#d8dee8] flex items-center justify-center">

            <div className="w-[430px] border border-[#8ea9c1] bg-[#f5f5f5] shadow">

                <div className="h-10 bg-gradient-to-b from-[#4f93d2] to-[#2d6ea9] border-b border-[#1e4f7a] flex items-center px-4">

                    <GraduationCap
                        size={18}
                        className="text-white"
                    />

                    <span className="ml-2 text-white font-semibold text-sm">

                        StuPo Login

                    </span>

                </div>

                <div className="p-8">

                    <table className="w-full">

                        <tbody>

                            <tr>

                                <td className="w-28 text-sm font-medium text-gray-700 pb-4">

                                    Email

                                </td>

                                <td className="pb-4">

                                    <input
                                        type="email"
                                        value={form.email}
                                        onChange={(e)=>
                                            setForm({
                                                ...form,
                                                email:e.target.value,
                                            })
                                        }
                                        className="w-full border border-[#7f9db9] bg-white px-2 py-1 text-sm outline-none"
                                    />

                                </td>

                            </tr>

                            <tr>

                                <td className="text-sm font-medium text-gray-700 pb-4">

                                    Password

                                </td>

                                <td className="pb-4">

                                    <input
                                        type="password"
                                        value={form.password}
                                        onChange={(e)=>
                                            setForm({
                                                ...form,
                                                password:e.target.value,
                                            })
                                        }
                                        className="w-full border border-[#7f9db9] bg-white px-2 py-1 text-sm outline-none"
                                    />

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <div className="flex justify-end gap-2 mt-4">

                        <button
                            onClick={() => navigate("/")}
                            type="button"
                            className="px-5 py-1 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            onClick={handleSubmit}
                            className="px-5 py-1 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                        >
                            Login
                        </button>

                    </div>

                    <div className="border-t border-gray-300 mt-8 pt-4 text-center text-xs text-gray-600">

                        New Teacher?

                        <Link
                            to="/"
                            className="text-[#005a9c] ml-1 underline"
                        >
                            Create Account
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

}
