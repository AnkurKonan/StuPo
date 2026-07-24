import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

import {
    getExams,
    createExam,
    deleteExam,
} from "../../api/exam";

export default function Exams() {

    const [exams, setExams] = useState([]);

    const [form, setForm] = useState({
        name: "",
        exam_date: "",
        student_class: "",
        section: "",
    });

    async function loadExams() {
        try {
            const data = await getExams();
            setExams(data);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        loadExams();
    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        await createExam(form);

        setForm({
            name: "",
            exam_date: "",
            student_class: "",
            section: "",
        });

        loadExams();

    }

    async function remove(id) {

        if (!window.confirm("Delete this exam?")) return;

        await deleteExam(id);

        loadExams();

    }

    return (

        <Layout>

            <div className="space-y-5">

                {/* Create Exam */}

                <div className="border border-[#7b8ca3] bg-white">

                    <div className="h-8 flex items-center px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                        <span className="text-[13px] font-bold text-[#23476e]">
                            Create Exam
                        </span>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-4"
                    >

                        <div>

                            <label className="block text-xs font-semibold mb-1">
                                Exam Name
                            </label>

                            <input
                                value={form.name}
                                onChange={(e)=>
                                    setForm({
                                        ...form,
                                        name:e.target.value,
                                    })
                                }
                                className="w-full h-8 border border-gray-400 px-2 outline-none"
                            />

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">
                                Exam Date
                            </label>

                            <input
                                type="date"
                                value={form.exam_date}
                                onChange={(e)=>
                                    setForm({
                                        ...form,
                                        exam_date:e.target.value,
                                    })
                                }
                                className="w-full h-8 border border-gray-400 px-2"
                            />

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">
                                Class
                            </label>

                            <input
                                value={form.student_class}
                                onChange={(e)=>
                                    setForm({
                                        ...form,
                                        student_class:e.target.value,
                                    })
                                }
                                className="w-full h-8 border border-gray-400 px-2"
                            />

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">
                                Section
                            </label>

                            <input
                                value={form.section}
                                onChange={(e)=>
                                    setForm({
                                        ...form,
                                        section:e.target.value,
                                    })
                                }
                                className="w-full h-8 border border-gray-400 px-2"
                            />

                        </div>

                        <button
                            type="submit"
                            className="col-span-2 lg:col-span-4 h-8 border border-gray-500 bg-gradient-to-b from-white to-gray-300 hover:from-white hover:to-gray-200"
                        >
                            Add Exam
                        </button>

                    </form>

                </div>

                {/* Exam Inventory */}

                <div className="border border-[#7b8ca3] bg-white">

                    <div className="h-8 flex items-center px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                        <span className="text-[13px] font-bold text-[#23476e]">
                            Exam Inventory
                        </span>

                    </div>

                    <table className="w-full text-sm">

                        <thead>

                            <tr className="bg-[#eef3f8] border-b">

                                <th className="text-left px-4 py-2">
                                    Name
                                </th>

                                <th className="text-left px-4 py-2">
                                    Date
                                </th>

                                <th className="text-left px-4 py-2">
                                    Class
                                </th>

                                <th className="text-left px-4 py-2">
                                    Section
                                </th>

                                <th className="text-left px-4 py-2">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {exams.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="text-center py-8 text-gray-500"
                                    >

                                        No exams available.

                                    </td>

                                </tr>

                            )}

                            {exams.map((exam)=>(

                                <tr
                                    key={exam.id}
                                    className="border-b hover:bg-[#eef5ff]"
                                >

                                    <td className="px-4 py-3">
                                        {exam.name}
                                    </td>

                                    <td className="px-4">
                                        {exam.exam_date}
                                    </td>

                                    <td className="px-4">
                                        {exam.student_class}
                                    </td>

                                    <td className="px-4">
                                        {exam.section}
                                    </td>

                                    <td className="px-4">

                                        <button
                                            onClick={()=>remove(exam.id)}
                                            className="px-3 py-1 border border-gray-500 bg-gradient-to-b from-white to-gray-300 hover:from-white hover:to-gray-200"
                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}
