import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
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
       <Layout>
        <div className="min-h-screen bg-slate-950 text-white p-10">

            <h1 className="text-4xl font-bold mb-8">

                Students

            </h1>

            <div className="flex gap-4 mb-8">

                <input
                    placeholder="Search..."
                    className="bg-slate-900 rounded p-3"
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />

                <input
                    placeholder="Class"
                    className="bg-slate-900 rounded p-3 w-28"
                    value={studentClass}
                    onChange={(e)=>setStudentClass(e.target.value)}
                />

                <input
                    placeholder="Section"
                    className="bg-slate-900 rounded p-3 w-28"
                    value={section}
                    onChange={(e)=>setSection(e.target.value)}
                />

            </div>

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-5 gap-3 mb-10"
            >

                <input
                    placeholder="First Name"
                    className="bg-slate-900 p-3 rounded"
                    value={form.first_name}
                    onChange={(e)=>setForm({...form,first_name:e.target.value})}
                />

                <input
                    placeholder="Last Name"
                    className="bg-slate-900 p-3 rounded"
                    value={form.last_name}
                    onChange={(e)=>setForm({...form,last_name:e.target.value})}
                />

                <input
                    placeholder="Roll Number"
                    className="bg-slate-900 p-3 rounded"
                    value={form.roll_number}
                    onChange={(e)=>setForm({...form,roll_number:e.target.value})}
                />

                <input
                    placeholder="Class"
                    className="bg-slate-900 p-3 rounded"
                    value={form.student_class}
                    onChange={(e)=>setForm({...form,student_class:e.target.value})}
                />

                <input
                    placeholder="Section"
                    className="bg-slate-900 p-3 rounded"
                    value={form.section}
                    onChange={(e)=>setForm({...form,section:e.target.value})}
                />

                <button className="bg-cyan-600 rounded p-3 col-span-5">

                    Add Student

                </button>

            </form>

            {loading ? (

                <h2>Loading...</h2>

            ) : (

                <table className="w-full">

                    <thead>

                        <tr className="border-b border-slate-700">

                            <th>Roll</th>

                            <th>First</th>

                            <th>Last</th>

                            <th>Class</th>

                            <th>Section</th>

                            <th></th>

                        </tr>

                    </thead>

                    <tbody>

                        {students.map(student=>(

                            <tr
                                key={student.id}
                                className="border-b border-slate-800"
                            >

                                <td className="py-4">

                                    {student.roll_number}

                                </td>

                                <td>

                                    {student.first_name}

                                </td>

                                <td>

                                    {student.last_name}

                                </td>

                                <td>

                                    {student.student_class}

                                </td>

                                <td>

                                    {student.section}

                                </td>

                                <td>

                                    <button

                                        onClick={()=>remove(student.id)}

                                        className="bg-red-600 px-4 py-2 rounded"

                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

            <div className="flex justify-between mt-10">

                <button

                    disabled={page===1}

                    onClick={()=>setPage(page-1)}

                    className="bg-slate-800 px-5 py-2 rounded"

                >

                    Previous

                </button>

                <span>

                    Page {page}

                </span>

                <button

                    disabled={page*10>=total}

                    onClick={()=>setPage(page+1)}

                    className="bg-slate-800 px-5 py-2 rounded"

                >

                    Next

                </button>

            </div>

      </div>
    </Layout>
    );
}
