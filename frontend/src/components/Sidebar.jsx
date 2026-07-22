import { NavLink } from "react-router-dom";

const links = [

    ["Dashboard","/dashboard"],

    ["Students","/students"],

    ["Subjects","/subjects"],

    ["Marks","/marks"],

    ["Attendance","/attendance"],

    ["Exams","/exams"],

    ["Timetable","/timetable"],

    ["Analytics","/analytics"],

];

export default function Sidebar(){

    return(

        <aside className="w-64 bg-slate-900 border-r border-slate-800">

            <div className="text-3xl font-bold p-8">

                StuPo

            </div>

            {links.map(([name,path])=>(

                <NavLink

                    key={path}

                    to={path}

                    className={({isActive})=>

                        `block px-8 py-4 ${
                            isActive
                                ? "bg-cyan-600"
                                : "hover:bg-slate-800"
                        }`
                    }

                >

                    {name}

                </NavLink>

            ))}

        </aside>

    );

}
