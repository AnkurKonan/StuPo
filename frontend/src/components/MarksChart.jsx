import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

import { useEffect, useState } from "react";

import api from "../api/axios";

export default function MarksChart() {

    const [data, setData] = useState([]);

    useEffect(() => {

        load();

    }, []);

    async function load() {

        const res = await api.get(
            "/analytics/marks"
        );

        setData(res.data);

    }

    return (

        <div className="bg-slate-900 rounded-xl p-6 mt-10">

            <h2 className="text-2xl mb-6">

                Average Marks By Class

            </h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <BarChart data={data}>

                    <XAxis dataKey="class"/>

                    <YAxis/>

                    <Tooltip/>

                    <Bar dataKey="marks"/>

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}
