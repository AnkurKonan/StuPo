import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";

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

        <div className="min-h-screen bg-slate-950 flex justify-center items-center">

            <div className="w-full max-w-md bg-slate-900 rounded-2xl p-8">

                <h1 className="text-4xl font-bold mb-8">
                    Login
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-3 rounded-lg bg-slate-800"

                        onChange={(e)=>

                            setForm({

                                ...form,

                                email:e.target.value,

                            })

                        }

                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full p-3 rounded-lg bg-slate-800"

                        onChange={(e)=>

                            setForm({

                                ...form,

                                password:e.target.value,

                            })

                        }

                    />

                    <button
                        className="w-full bg-cyan-500 py-3 rounded-lg"
                    >
                        Login
                    </button>

                </form>

                <p className="mt-6 text-center">

                    Don't have an account?

                    <Link
                        to="/"
                        className="text-cyan-400 ml-2"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

}
