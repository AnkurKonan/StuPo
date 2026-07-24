import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function MarksChart() {

    const [data, setData] = useState([]);

    useEffect(() => {
        load();
    }, []);

    async function load() {
        const res = await api.get("/analytics/marks");
        setData(res.data);
    }

    return (

        <div className="mt-6 border border-[#7b8ca3] bg-white">

            {/* Title Bar */}
            <div className="px-3 py-2 bg-gradient-to-b from-[#f6f7fa] to-[#d5dce8] border-b border-[#7b8ca3] font-bold text-[13px] text-[#003366]">

                Average Marks By Class

            </div>

            {/* Chart */}
            <div className="p-4 h-[380px]">

                <ResponsiveContainer width="100%" height="100%">

                    <BarChart data={data}>

                        <CartesianGrid stroke="#d5d5d5" />

                        <XAxis
                            dataKey="class"
                            tick={{ fill: "#000", fontSize: 12 }}
                        />

                        <YAxis
                            tick={{ fill: "#000", fontSize: 12 }}
                        />

                        <Tooltip
                            contentStyle={{
                                background: "#fffff8",
                                border: "1px solid #777",
                                borderRadius: 0,
                                fontSize: "12px",
                            }}
                        />

                        <Bar
                            dataKey="marks"
                            fill="#4d89d8"
                            stroke="#2c5e99"
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </div>

    );

}
