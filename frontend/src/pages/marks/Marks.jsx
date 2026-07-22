import { useEffect, useState } from "react";

import {
    getMarks,
    createMark,
    deleteMark,
} from "../../api/mark";

import { getStudents } from "../../api/student";
import { getSubjects } from "../../api/subject";

export default function Marks() {

    const [marks, setMarks] = useState([]);
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);

    const [form, setForm] = useState({
        student_id: "",
        subject_id: "",
        exam_type: "Mid Term",
        marks: "",
        max_marks: "100",
        remarks: "",
    });

    async function loadData() {
        try {
            const markData = await getMarks();
            const studentData = await getStudents();
            const subjectData = await getSubjects();

            setMarks(markData || []);
            setStudents(studentData.students || []);
            setSubjects(subjectData || []);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        await createMark({
            ...form,
            student_id: Number(form.student_id),
            subject_id: Number(form.subject_id),
            marks: Number(form.marks),
            max_marks: Number(form.max_marks),
        });

        setForm({
            student_id: "",
            subject_id: "",
            exam_type: "Mid Term",
            marks: "",
            max_marks: "100",
            remarks: "",
        });

        loadData();
    }

    async function remove(id) {
        await deleteMark(id);
        loadData();
    }

    function grade(mark, max) {
        const p = (mark / max) * 100;

        if (p >= 90) return "A+";
        if (p >= 80) return "A";
        if (p >= 70) return "B";
        if (p >= 60) return "C";
        if (p >= 50) return "D";
        return "F";
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-4xl font-bold mb-8">
                Marks Management
            </h1>

            <form
                onSubmit={handleSubmit}
                className="grid md:grid-cols-3 gap-4 mb-10"
            >

                <select
                    value={form.student_id}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            student_id: e.target.value,
                        })
                    }
                    className="bg-slate-900 p-3 rounded"
                >
                    <option value="">Select Student</option>

                    {students.map(student => (
                        <option
                            key={student.id}
                            value={student.id}
                        >
                            {student.first_name} {student.last_name}
                        </option>
                    ))}

                </select>

                <select
                    value={form.subject_id}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            subject_id: e.target.value,
                        })
                    }
                    className="bg-slate-900 p-3 rounded"
                >
                    <option value="">Select Subject</option>

                    {subjects.map(subject => (
                        <option
                            key={subject.id}
                            value={subject.id}
                        >
                            {subject.name}
                        </option>
                    ))}

                </select>

                <select
                    value={form.exam_type}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            exam_type: e.target.value,
                        })
                    }
                    className="bg-slate-900 p-3 rounded"
                >
                    <option>Mid Term</option>
                    <option>Final</option>
                    <option>Unit Test</option>
                    <option>Practical</option>
                </select>

                <input
                    type="number"
                    placeholder="Marks"
                    className="bg-slate-900 p-3 rounded"
                    value={form.marks}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            marks: e.target.value,
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Maximum Marks"
                    className="bg-slate-900 p-3 rounded"
                    value={form.max_marks}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            max_marks: e.target.value,
                        })
                    }
                />

                <input
                    placeholder="Remarks"
                    className="bg-slate-900 p-3 rounded"
                    value={form.remarks}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            remarks: e.target.value,
                        })
                    }
                />

                <button className="bg-cyan-600 hover:bg-cyan-500 p-3 rounded font-semibold">
                    Save Marks
                </button>

            </form>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="border-b border-slate-700">

                        <tr>

                            <th className="py-3">Student</th>
                            <th>Subject</th>
                            <th>Exam</th>
                            <th>Marks</th>
                            <th>Grade</th>
                            <th>Remarks</th>
                            <th></th>

                        </tr>

                    </thead>

                    <tbody>

                        {marks.map(mark => {

                            const student = students.find(
                                s => s.id === mark.student_id
                            );

                            const subject = subjects.find(
                                s => s.id === mark.subject_id
                            );

                            return (

                                <tr
                                    key={mark.id}
                                    className="border-b border-slate-800"
                                >

                                    <td className="py-3">
                                        {student
                                            ? `${student.first_name} ${student.last_name}`
                                            : "-"}
                                    </td>

                                    <td>
                                        {subject?.name || "-"}
                                    </td>

                                    <td>
                                        {mark.exam_type}
                                    </td>

                                    <td>
                                        {mark.marks}/{mark.max_marks}
                                    </td>

                                    <td>
                                        {grade(mark.marks, mark.max_marks)}
                                    </td>

                                    <td>
                                        {mark.remarks || "-"}
                                    </td>

                                    <td>

                                        <button
                                            onClick={() => remove(mark.id)}
                                            className="bg-red-600 hover:bg-red-500 px-3 py-2 rounded"
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            );

                        })}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
