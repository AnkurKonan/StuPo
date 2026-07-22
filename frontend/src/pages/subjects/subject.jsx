import Layout from "../../components/Layout";

import {
    useEffect,
    useState,
} from "react";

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

        await createSubject({

            name,

        });

        setName("");

        load();

    }

    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">

                Subjects

            </h1>

            <form

                onSubmit={add}

                className="flex gap-4 mb-8"

            >

                <input

                    value={name}

                    onChange={(e)=>

                        setName(e.target.value)

                    }

                    className="bg-slate-800 p-3 rounded"

                    placeholder="Subject Name"

                />

                <button

                    className="bg-cyan-600 px-6 rounded"

                >

                    Add

                </button>

            </form>

            <div className="space-y-3">

                {subjects.map(subject=>(

                    <div

                        key={subject.id}

                        className="bg-slate-900 rounded-xl p-5 flex justify-between"

                    >

                        <div>

                            {subject.name}

                        </div>

                        <button

                            onClick={()=>

                                deleteSubject(subject.id).then(load)

                            }

                            className="bg-red-600 px-4 rounded"

                        >

                            Delete

                        </button>

                    </div>

                ))}

            </div>

        </Layout>

    );

}
