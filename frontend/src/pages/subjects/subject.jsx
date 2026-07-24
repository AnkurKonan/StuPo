import { useEffect, useState } from "react";

import Layout from "../../components/Layout";

import {
    getSubjects,
    createSubject,
    deleteSubject,
} from "../../api/subject";

export default function Subject() {

    const [subjects, setSubjects] = useState([]);

    const [name, setName] = useState("");

    async function load() {

        const data = await getSubjects();

        setSubjects(data);

    }

    useEffect(() => {

        load();

    }, []);

    async function add(e) {

        e.preventDefault();

        if (!name.trim()) return;

        await createSubject({
            name,
        });

        setName("");

        load();

    }

    async function remove(id) {

        if (!confirm("Delete this subject?")) return;

        await deleteSubject(id);

        load();

    }

    return (

        <Layout>

            <div className="min-h-screen bg-[#dfe6ee] p-4 text-[#222]">

                <div className="border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="h-8 bg-gradient-to-b from-[#4d93d1] to-[#2f6ea8] border-b border-[#2a5d8b] flex items-center px-3">

                        <span className="text-white text-sm font-semibold">

                            Subject Management

                        </span>

                    </div>

                    <div className="p-4 text-sm">

                        Manage all academic subjects.

                    </div>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-[#f4f4f4]">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Add Subject

                    </div>

                    <form
                        onSubmit={add}
                        className="p-4 flex gap-3"
                    >

                        <input
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            placeholder="Subject Name"
                            className="flex-1 h-8 px-2 border border-[#7f9db9] bg-white text-sm outline-none"
                        />

                        <button
                            className="h-8 px-5 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                        >

                            Add Subject

                        </button>

                    </form>

                </div>

                <div className="mt-4 border border-[#9aa8b6] bg-white">

                    <div className="bg-[#d7e2ec] border-b border-[#9aa8b6] px-3 py-2 font-semibold text-sm">

                        Subject List

                    </div>

                    <table className="w-full text-sm border-collapse">

                        <thead className="bg-[#e6edf4]">

                            <tr>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">

                                    ID

                                </th>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-left">

                                    Subject Name

                                </th>

                                <th className="border border-[#c4ccd4] px-3 py-2 text-center">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {subjects.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={3}
                                        className="border border-[#d6d6d6] py-8 text-center text-gray-500"
                                    >

                                        No subjects found.

                                    </td>

                                </tr>

                            ) : (

                                subjects.map(subject => (

                                    <tr
                                        key={subject.id}
                                        className="hover:bg-[#eef5fb]"
                                    >

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {subject.id}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2">

                                            {subject.name}

                                        </td>

                                        <td className="border border-[#d6d6d6] px-3 py-2 text-center">

                                            <button
                                                onClick={()=>remove(subject.id)}
                                                className="h-7 px-3 border border-gray-500 bg-[#ececec] hover:bg-[#dcdcdc] text-sm"
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}
