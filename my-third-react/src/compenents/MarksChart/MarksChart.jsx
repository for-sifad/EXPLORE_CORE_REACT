import { use } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from "recharts";

const MarksChart = ({ marksPromise }) => {
    const marksRes = use(marksPromise);
    const marks = marksRes.data;

    const marksData = marks.map(studentData => {
        const student = {
            id: studentData.student_id,
            name: studentData.name,
            physics: studentData.marks.physics,
            chemistry: studentData.marks.chemistry,
            math: studentData.marks.math
        }
        const avg = (student.physics + student.chemistry + student.math) / 3;
        student.avg = avg;
        return student;
    });

    return (
        <div className="mx-4 md:mx-auto w-auto md:mt-40">
            <BarChart
                style={{ width: '100%', maxWidth: 800, maxHeight: '70vh', aspectRatio: 1.618, margin: '0 auto' }}
                responsive
                data={marksData}
            >
                <CartesianGrid stroke="#94a3b8" strokeDasharray="5 5" strokeOpacity={0.5} />
                <XAxis dataKey="name"/>
                <YAxis strokeWidth={3} />
                <Legend />
                <Tooltip
                    contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                        borderRadius: "8px",
                        color: "#ffffff",
                    }}
                    itemStyle={{
                        color: "#38bdf8",
                    }}
                    labelStyle={{
                        color: "#facc15",
                        fontWeight: "bold",
                    }}
                />
                <Bar
                    dataKey="physics"
                    fill="#0ea5e9"
                    fillOpacity={0.85}
                    stroke="#0369a1"
                    strokeWidth={2}
                    radius={4}
                    barSize={30}
                />
                <Bar
                    dataKey="chemistry"
                    fill="#FCB700"
                    fillOpacity={0.85}
                    stroke="#FCB700"
                    strokeWidth={2}
                    radius={4}
                    barSize={30}
                />
                <Bar
                    dataKey="math"
                    fill="#800122"
                    fillOpacity={0.85}
                    stroke="#800122"
                    strokeWidth={2}
                    radius={4}
                    barSize={30}
                />
            </BarChart>
        </div>
    );
};

export default MarksChart;