import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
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

        <div className="min-h-screen bg-slate-950 flex justify-center items-center">

            <div className="w-full max-w-md bg-slate-900 rounded-2xl p-8">

                <h1 className="text-4xl font-bold mb-8">
                    Create Account
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Full Name"
                        onChange={(e)=>
                            setForm({
                                ...form,
                                name:e.target.value
                            })
                        }
                    />

                    <input
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Email"
                        onChange={(e)=>
                            setForm({
                                ...form,
                                email:e.target.value
                            })
                        }
                    />

                    <input
                        type="password"
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Password"
                        onChange={(e)=>
                            setForm({
                                ...form,
                                password:e.target.value
                            })
                        }
                    />

                    <button
                        className="w-full bg-cyan-500 py-3 rounded-lg"
                    >
                        Register
                    </button>

                </form>

                <p className="mt-6 text-center">

                    Already have an account?

                    <Link
                        className="text-cyan-400 ml-2"
                        to="/login"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}
