import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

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

        if (!confirm("Delete this mark?")) return;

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

        <Layout>

            <div className="min-h-screen bg-[#dfe6ee] p-4 text-[#222]">

                <div className="border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="h-8 bg-gradient-to-b from-[#4d93d1] to-[#2f6ea8] border-b border-[#2a5d8b] flex items-center px-3">

                        <span className="text-white text-sm font-semibold">

                            Marks Management

                        </span>

                    </div>

                    <div className="p-4 text-sm">

                        Record examination marks and grades.

                    </div>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Add Marks

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-3 gap-3 p-4"
                    >

                        <select
                            value={form.student_id}
                            onChange={(e)=>setForm({...form,student_id:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        >

                            <option value="">Student</option>

                            {students.map(student=>(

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
                            onChange={(e)=>setForm({...form,subject_id:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        >

                            <option value="">Subject</option>

                            {subjects.map(subject=>(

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
                            onChange={(e)=>setForm({...form,exam_type:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        >

                            <option>Mid Term</option>
                            <option>Final</option>
                            <option>Unit Test</option>
                            <option>Practical</option>

                        </select>

                        <input
                            type="number"
                            placeholder="Marks"
                            value={form.marks}
                            onChange={(e)=>setForm({...form,marks:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        />

                        <input
                            type="number"
                            placeholder="Maximum Marks"
                            value={form.max_marks}
                            onChange={(e)=>setForm({...form,max_marks:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        />

                        <input
                            placeholder="Remarks"
                            value={form.remarks}
                            onChange={(e)=>setForm({...form,remarks:e.target.value})}
                            className="h-8 border border-[#7f9db9] px-2 bg-white text-sm"
                        />

                        <button className="col-span-3 h-8 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm">

                            Save Marks

                        </button>

                    </form>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-white">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Marks Records

                    </div>

                    <table className="w-full text-sm border-collapse">

                        <thead className="bg-[#e6edf4]">

                            <tr>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Student</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Subject</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Exam</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Marks</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Grade</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">Remarks</th>
                                <th className="border border-[#c4ccd4] px-3 py-2 text-center">Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {marks.map(mark=>{

                                const student=students.find(
                                    s=>s.id===mark.student_id
                                );

                                const subject=subjects.find(
                                    s=>s.id===mark.subject_id
                                );

                                return(

                                    <tr
                                        key={mark.id}
                                        className="hover:bg-[#eef5fb]"
                                    >

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {student
                                                ? `${student.first_name} ${student.last_name}`
                                                : "-"}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {subject?.name || "-"}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {mark.exam_type}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {mark.marks}/{mark.max_marks}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {grade(mark.marks,mark.max_marks)}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {mark.remarks || "-"}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2 text-center">

                                            <button
                                                onClick={()=>remove(mark.id)}
                                                className="h-7 px-3 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                )

                            })}

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}
