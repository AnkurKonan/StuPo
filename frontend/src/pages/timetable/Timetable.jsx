import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

import {
    CalendarDays,
    Clock3,
    Plus,
    Trash2,
} from "lucide-react";

import {
    getTimetables,
    createTimetable,
    deleteTimetable,
} from "../../api/timetable";

import { getSubjects } from "../../api/subject";

export default function Timetable() {

    const [timetable, setTimetable] = useState([]);
    const [subjects, setSubjects] = useState([]);

    const [form, setForm] = useState({

        day: "Monday",

        start_time: "",

        end_time: "",

        student_class: "",

        section: "",

        subject_id: "",

    });

    async function loadData() {

        try {

            const timetableData =
                await getTimetables();

            const subjectData =
                await getSubjects();

            setTimetable(timetableData || []);

            setSubjects(subjectData || []);

        }

        catch (err) {

            console.error(err);

        }

    }

    useEffect(() => {

        loadData();

    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        await createTimetable({

            ...form,

            subject_id: Number(form.subject_id),

        });

        setForm({

            day: "Monday",

            start_time: "",

            end_time: "",

            student_class: "",

            section: "",

            subject_id: "",

        });

        loadData();

    }

    async function remove(id) {

        if (!window.confirm("Delete this timetable entry?"))
            return;

        await deleteTimetable(id);

        loadData();

    }

    return (

        <Layout>

            <div className="space-y-5">

                {/* Create Timetable */}

                <div className="border border-[#7b8ca3] bg-white">

                    <div className="h-8 flex items-center px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                        <CalendarDays
                            size={15}
                            className="mr-2 text-[#2b587a]"
                        />

                        <span className="text-[13px] font-bold text-[#23476e]">

                            Create Timetable

                        </span>

                    </div>

                    <form

                        onSubmit={handleSubmit}

                        className="grid grid-cols-3 gap-5 p-5"

                    >

                        <div>

                            <label className="block text-xs font-semibold mb-1">

                                Day

                            </label>

                            <select

                                value={form.day}

                                onChange={(e)=>

                                    setForm({

                                        ...form,

                                        day:e.target.value,

                                    })

                                }

                                className="border border-gray-400 h-9 w-full px-2"

                            >

                                <option>Monday</option>
                                <option>Tuesday</option>
                                <option>Wednesday</option>
                                <option>Thursday</option>
                                <option>Friday</option>
                                <option>Saturday</option>

                            </select>

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">

                                Start Time

                            </label>

                            <input

                                type="time"

                                value={form.start_time}

                                onChange={(e)=>

                                    setForm({

                                        ...form,

                                        start_time:e.target.value,

                                    })

                                }

                                className="border border-gray-400 h-9 w-full px-2"

                            />

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">

                                End Time

                            </label>

                            <input

                                type="time"

                                value={form.end_time}

                                onChange={(e)=>

                                    setForm({

                                        ...form,

                                        end_time:e.target.value,

                                    })

                                }

                                className="border border-gray-400 h-9 w-full px-2"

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

                                placeholder="10"

                                className="border border-gray-400 h-9 w-full px-2"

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

                                placeholder="A"

                                className="border border-gray-400 h-9 w-full px-2"

                            />

                        </div>

                        <div>

                            <label className="block text-xs font-semibold mb-1">

                                Subject

                            </label>

                            <select

                                value={form.subject_id}

                                onChange={(e)=>

                                    setForm({

                                        ...form,

                                        subject_id:e.target.value,

                                    })

                                }

                                className="border border-gray-400 h-9 w-full px-2"

                            >

                                <option value="">

                                    Select Subject

                                </option>

                                {subjects.map(subject=>(

                                    <option

                                        key={subject.id}

                                        value={subject.id}

                                    >

                                        {subject.name}

                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="col-span-3 flex justify-end">

                            <button

                                className="flex items-center gap-2 px-5 h-9 border border-gray-500 bg-gradient-to-b from-[#ffffff] to-[#d8d8d8] hover:from-[#ffffff] hover:to-[#c7c7c7]"

                            >

                                <Plus size={16}/>

                                Add Timetable

                            </button>

                        </div>

                    </form>

                </div>

                {/* Timetable Records */}

                <div className="border border-[#7b8ca3] bg-white">

                    <div className="h-8 flex items-center px-3 bg-gradient-to-b from-[#f7f8fa] to-[#d5dce8] border-b border-[#7b8ca3]">

                        <Clock3
                            size={15}
                            className="mr-2 text-[#2b587a]"
                        />

                        <span className="text-[13px] font-bold text-[#23476e]">

                            Weekly Timetable

                        </span>

                    </div>

                    <table className="w-full text-sm">

                        <thead>

                            <tr className="bg-[#eef3f8] border-b">

                                <th className="text-left px-4 py-2">

                                    Day

                                </th>

                                <th className="text-left px-4 py-2">

                                    Time

                                </th>

                                <th className="text-left px-4 py-2">

                                    Class

                                </th>

                                <th className="text-left px-4 py-2">

                                    Section

                                </th>

                                <th className="text-left px-4 py-2">

                                    Subject

                                </th>

                                <th className="text-left px-4 py-2">

                                    Action

                                </th>

                            </tr>

                        </thead>

              <tbody>
                {timetable.length === 0 && (

                    <tr>

                        <td
                            colSpan="6"
                            className="text-center py-8 text-gray-500"
                        >

                            No timetable entries available.

                        </td>

                    </tr>

                )}

                {timetable.map((entry) => {

                    const subject = subjects.find(
                        s => s.id === entry.subject_id
                    );

                    return (

                        <tr
                            key={entry.id}
                            className="border-b hover:bg-[#eef5ff]"
                        >

                            <td className="px-4 py-3">

                                {entry.day}

                            </td>

                            <td className="px-4">

                                {entry.start_time} - {entry.end_time}

                            </td>

                            <td className="px-4">

                                {entry.student_class}

                            </td>

                            <td className="px-4">

                                {entry.section}

                            </td>

                            <td className="px-4">

                                {subject?.name || "-"}

                            </td>

                            <td className="px-4">

                                <button
                                    onClick={() => remove(entry.id)}
                                    className="flex items-center gap-2 px-3 py-1 border border-gray-500 bg-gradient-to-b from-[#ffffff] to-[#d8d8d8] hover:from-[#ffffff] hover:to-[#c7c7c7]"
                                >

                                    <Trash2 size={15} />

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

</Layout>

);

}
