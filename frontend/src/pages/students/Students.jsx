import { useEffect, useState } from "react";

import {
    getStudents,
    createStudent,
    deleteStudent,
} from "../../api/student";

export default function Students() {

    const [students, setStudents] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);

    const [search, setSearch] = useState("");
    const [studentClass, setStudentClass] = useState("");
    const [section, setSection] = useState("");

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        roll_number: "",
        student_class: "",
        section: "",
    });

    async function loadStudents() {

        setLoading(true);

        const data = await getStudents(
            page,
            10,
            search,
            studentClass,
            section
        );

        setStudents(data.students);
        setTotal(data.total);

        setLoading(false);

    }

    useEffect(() => {

        loadStudents();

    }, [page, search, studentClass, section]);

    async function handleSubmit(e) {

        e.preventDefault();

        await createStudent(form);

        setForm({
            first_name: "",
            last_name: "",
            roll_number: "",
            student_class: "",
            section: "",
        });

        loadStudents();

    }

    async function remove(id) {

        if (!confirm("Delete this student?")) return;

        await deleteStudent(id);

        loadStudents();

    }

    return (

        <div className="min-h-screen bg-[#dfe6ee] p-4 text-[#222]">

            <div className="border border-[#9aa8b6] bg-[#f4f4f4]">

                <div className="h-8 bg-gradient-to-b from-[#4d93d1] to-[#2f6ea8] border-b border-[#2a5d8b] flex items-center px-3">

                    <span className="text-white text-sm font-semibold">

                        Student Management

                    </span>

                </div>

                <div className="p-4 text-sm">

                    Manage student records.

                </div>

            </div>

            <div className="mt-4 border border-[#9aa8b6] bg-[#f4f4f4]">

                <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                    Search Students

                </div>

                <div className="p-4 grid grid-cols-4 gap-4">

                    <input
                        placeholder="Student Name"
                        value={search}
                        onChange={(e)=>setSearch(e.target.value)}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm outline-none"
                    />

                    <input
                        placeholder="Class"
                        value={studentClass}
                        onChange={(e)=>setStudentClass(e.target.value)}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm outline-none"
                    />

                    <input
                        placeholder="Section"
                        value={section}
                        onChange={(e)=>setSection(e.target.value)}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm outline-none"
                    />

                    <button
                        className="border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] h-8 text-sm"
                    >

                        Search

                    </button>

                </div>

            </div>

            <div className="mt-4 border border-[#9aa8b6] bg-[#f4f4f4]">

                <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                    Add Student

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="p-4 grid grid-cols-5 gap-3"
                >

                    <input
                        placeholder="First Name"
                        value={form.first_name}
                        onChange={(e)=>setForm({...form,first_name:e.target.value})}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm"
                    />

                    <input
                        placeholder="Last Name"
                        value={form.last_name}
                        onChange={(e)=>setForm({...form,last_name:e.target.value})}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm"
                    />

                    <input
                        placeholder="Roll Number"
                        value={form.roll_number}
                        onChange={(e)=>setForm({...form,roll_number:e.target.value})}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm"
                    />

                    <input
                        placeholder="Class"
                        value={form.student_class}
                        onChange={(e)=>setForm({...form,student_class:e.target.value})}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm"
                    />

                    <input
                        placeholder="Section"
                        value={form.section}
                        onChange={(e)=>setForm({...form,section:e.target.value})}
                        className="border border-[#7f9db9] bg-white h-8 px-2 text-sm"
                    />

                    <div className="col-span-5 flex justify-end mt-2">

                        <button
                            className="border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] px-5 h-8 text-sm"
                        >

                            Add Student

                        </button>

                    </div>

                </form>

            </div>

            <div className="mt-4 border border-[#9aa8b6] bg-white">

                <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                    Student Records

                </div>

                {loading ? (

                    <div className="p-8 text-center text-sm">

                        Loading...

                    </div>

                ) : (

                    <table className="w-full text-sm border-collapse">

                        <thead className="bg-[#e6edf4]">

                            <tr>

                                <th className="border border-[#c4ccd4] px-2 py-2 text-left">

                                    Roll

                                </th>

                                <th className="border border-[#c4ccd4] px-2 py-2 text-left">

                                    First Name

                                </th>

                                <th className="border border-[#c4ccd4] px-2 py-2 text-left">

                                    Last Name

                                </th>

                                <th className="border border-[#c4ccd4] px-2 py-2 text-left">

                                    Class

                                </th>

                                <th className="border border-[#c4ccd4] px-2 py-2 text-left">

                                    Section

                                </th>

                                <th className="border border-[#c4ccd4] px-2 py-2">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {students.map(student=>(

                                <tr
                                    key={student.id}
                                    className="hover:bg-[#eef5fb]"
                                >

                                    <td className="border border-[#d6d6d6] px-2 py-2">

                                        {student.roll_number}

                                    </td>

                                    <td className="border border-[#d6d6d6] px-2 py-2">

                                        {student.first_name}

                                    </td>

                                    <td className="border border-[#d6d6d6] px-2 py-2">

                                        {student.last_name}

                                    </td>

                                    <td className="border border-[#d6d6d6] px-2 py-2">

                                        {student.student_class}

                                    </td>

                                    <td className="border border-[#d6d6d6] px-2 py-2">

                                        {student.section}

                                    </td>

                                    <td className="border border-[#d6d6d6] px-2 py-2 text-center">

                                        <button
                                            onClick={()=>remove(student.id)}
                                            className="border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] px-3 h-7 text-sm"
                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

            <div className="mt-4 flex justify-between items-center">

                <button
                    disabled={page===1}
                    onClick={()=>setPage(page-1)}
                    className="border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] px-4 h-8 text-sm disabled:opacity-50"
                >

                    Previous

                </button>

                <span className="text-sm">

                    Page {page}

                </span>

                <button
                    disabled={page*10>=total}
                    onClick={()=>setPage(page+1)}
                    className="border border-gray-500 bg-[#ececec] hover:bg-[#dddddd] px-4 h-8 text-sm disabled:opacity-50"
                >

                    Next

                </button>

            </div>

        </div>

    );

}
