import { useEffect, useState } from "react";

import {
    getAttendance,
    createAttendance,
    deleteAttendance,
} from "../../api/attendance";

import { getStudents } from "../../api/student";

export default function Attendance() {

    const [attendance, setAttendance] = useState([]);
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        student_id: "",
        date: "",
        status: "Present",
    });

    async function loadData() {

        const attendanceData = await getAttendance();
        const studentData = await getStudents();

        setAttendance(attendanceData);
        setStudents(studentData.students);

    }

    useEffect(() => {
        loadData();
    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        await createAttendance({
            ...form,
            student_id: Number(form.student_id),
        });

        setForm({
            student_id: "",
            date: "",
            status: "Present",
        });

        loadData();

    }

    async function remove(id) {

        await deleteAttendance(id);

        loadData();

    }

    return (

        <div className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-4xl font-bold mb-8">
                Attendance
            </h1>

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-4 gap-4 mb-10"
            >

                <select
                    value={form.student_id}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            student_id:e.target.value,
                        })
                    }
                    className="bg-slate-900 p-3 rounded"
                >

                    <option value="">Student</option>

                    {students.map(student => (

                        <option
                            key={student.id}
                            value={student.id}
                        >
                            {student.first_name} {student.last_name}
                        </option>

                    ))}

                </select>

                <input
                    type="date"
                    className="bg-slate-900 p-3 rounded"
                    value={form.date}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            date:e.target.value,
                        })
                    }
                />

                <select
                    className="bg-slate-900 p-3 rounded"
                    value={form.status}
                    onChange={(e)=>
                        setForm({
                            ...form,
                            status:e.target.value,
                        })
                    }
                >
                    <option>Present</option>
                    <option>Absent</option>
                    <option>Late</option>
                </select>

                <button
                    className="bg-cyan-600 rounded"
                >
                    Save
                </button>

            </form>

            <table className="w-full">

                <thead>

                    <tr className="border-b border-slate-700">

                        <th>Student ID</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th></th>

                    </tr>

                </thead>

                <tbody>

                    {attendance.map(record => (

                        <tr
                            key={record.id}
                            className="border-b border-slate-800"
                        >

                            <td>{record.student_id}</td>
                            <td>{record.date}</td>
                            <td>{record.status}</td>

                            <td>

                                <button
                                    onClick={() => remove(record.id)}
                                    className="bg-red-600 px-3 py-2 rounded"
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
