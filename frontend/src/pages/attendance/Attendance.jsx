import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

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

        if (!confirm("Delete this attendance record?")) return;

        await deleteAttendance(id);

        loadData();

    }

    return (

        <Layout>

            <div className="min-h-screen bg-[#dfe6ee] p-4 text-[#222]">

                <div className="border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="h-8 bg-gradient-to-b from-[#4d93d1] to-[#2f6ea8] border-b border-[#2a5d8b] flex items-center px-3">

                        <span className="text-white text-sm font-semibold">

                            Attendance Management

                        </span>

                    </div>

                    <div className="p-4 text-sm">

                        Record and manage student attendance.

                    </div>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Add Attendance

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-4 gap-3 p-4"
                    >

                        <select
                            value={form.student_id}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    student_id:e.target.value,
                                })
                            }
                            className="h-8 px-2 border border-[#7f9db9] bg-white text-sm"
                        >

                            <option value="">
                                Select Student
                            </option>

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
                            value={form.date}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    date:e.target.value,
                                })
                            }
                            className="h-8 px-2 border border-[#7f9db9] bg-white text-sm"
                        />

                        <select
                            value={form.status}
                            onChange={(e)=>
                                setForm({
                                    ...form,
                                    status:e.target.value,
                                })
                            }
                            className="h-8 px-2 border border-[#7f9db9] bg-white text-sm"
                        >

                            <option>
                                Present
                            </option>

                            <option>
                                Absent
                            </option>

                            <option>
                                Late
                            </option>

                        </select>

                        <button
                            className="h-8 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                        >

                            Save Attendance

                        </button>

                    </form>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-white">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Attendance Records

                    </div>

                    <table className="w-full text-sm border-collapse">

                        <thead className="bg-[#e6edf4]">

                            <tr>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">

                                    Student

                                </th>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">

                                    Date

                                </th>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">

                                    Status

                                </th>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-center">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {attendance.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={4}
                                        className="border border-[#d6d6d6] py-8 text-center text-gray-500"
                                    >

                                        No attendance records found.

                                    </td>

                                </tr>

                            ) : (

                                attendance.map(record => {

                                    const student = students.find(
                                        s => s.id === record.student_id
                                    );

                                    return (

                                        <tr
                                            key={record.id}
                                            className="hover:bg-[#eef5fb]"
                                        >

                                            <td className="border border-[#d6d6d6] px-3 py-2">

                                                {student
                                                    ? `${student.first_name} ${student.last_name}`
                                                    : record.student_id}

                                            </td>

                                            <td className="border border-[#d6d6d6] px-3 py-2">

                                                {record.date}

                                            </td>

                                            <td className="border border-[#d6d6d6] px-3 py-2">

                                                {record.status}

                                            </td>

                                            <td className="border border-[#d6d6d6] px-3 py-2 text-center">

                                                <button
                                                    onClick={() => remove(record.id)}
                                                    className="h-7 px-3 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    );

                                })

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}
