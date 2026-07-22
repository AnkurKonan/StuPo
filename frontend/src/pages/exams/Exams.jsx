import { useEffect, useState } from "react";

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
    });

    async function loadExams() {
        const data = await getExams();
        setExams(data);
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
        });

        loadExams();

    }

    async function remove(id) {

        await deleteExam(id);

        loadExams();

    }

    return (

        <div className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-4xl font-bold mb-8">
                Exams
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex gap-4 mb-8"
            >

                <input
                    placeholder="Exam Name"
                    className="bg-slate-900 p-3 rounded"
                    value={form.name}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            name:e.target.value,
                        })
                    }
                />

                <input
                    type="date"
                    className="bg-slate-900 p-3 rounded"
                    value={form.exam_date}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            exam_date:e.target.value,
                        })
                    }
                />

                <button className="bg-cyan-600 px-6 rounded">
                    Add
                </button>

            </form>

            <table className="w-full">

                <thead>

                    <tr className="border-b border-slate-700">

                        <th className="text-left py-3">
                            Exam
                        </th>

                        <th className="text-left">
                            Date
                        </th>

                        <th>

                        </th>

                    </tr>

                </thead>

                <tbody>

                    {exams.map(exam => (

                        <tr
                            key={exam.id}
                            className="border-b border-slate-800"
                        >

                            <td className="py-3">
                                {exam.name}
                            </td>

                            <td>
                                {exam.exam_date}
                            </td>

                            <td>

                                <button
                                    onClick={() => remove(exam.id)}
                                    className="bg-red-600 px-4 py-2 rounded"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}
