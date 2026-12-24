import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

const resultData = [
    {
        "student_id": 1,
        "name": "Alice",
        "physics": 90,
        "chemistry": 90,
        "math": 90
    },
    {
        "student_id": 2,
        "name": "Bob",
        "physics": 88,
        "chemistry": 85,
        "math": 87
    },
    {
        "student_id": 3,
        "name": "Charlie",
        "physics": 81,
        "chemistry": 85,
        "math": 80
    },
    {
        "student_id": 4,
        "name": "David",
        "physics": 71,
        "chemistry": 75,
        "math": 72
    },
    {
        "student_id": 5,
        "name": "Eva",
        "physics": 60,
        "chemistry": 68,
        "math": 66
    },
    {
        "student_id": 6,
        "name": "Frank",
        "physics": 10,
        "chemistry": 12,
        "math": 18
    },
    {
        "student_id": 7,
        "name": "Grace",
        "physics": 50,
        "chemistry": 54,
        "math": 58
    },
    {
        "student_id": 8,
        "name": "Hank",
        "physics": 40,
        "chemistry": 42,
        "math": 47
    },
    {
        "student_id": 9,
        "name": "Ivy",
        "physics": 80,
        "chemistry": 84,
        "math": 82
    },
    {
        "student_id": 10,
        "name": "Jack",
        "physics": 55,
        "chemistry": 47,
        "math": 30
    }
]

const ResultsChart = () => {
    return (
        <div className="mx-4 md:mx-auto w-auto md:mt-40">
            <LineChart
                style={{ width: '100%', maxWidth: 600, maxHeight: '70vh', aspectRatio: 1.618, margin: '0 auto' }}
                responsive
                data={resultData}
            >
                <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#94a3b8"
                    vertical={true}
                    horizontal={true}
                    opacity={0.3}
                />

                <Line dataKey="physics" stroke="#6366f1" strokeWidth={3} />
                <Line dataKey="chemistry" stroke="#FCB700" strokeWidth={3} />
                <Line dataKey="math" stroke="#800122" strokeWidth={3} />
                <XAxis dataKey="name" />
                <YAxis width="auto" label={{ value: 'UV', position: 'insideLeft', angle: -90 }} />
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
            </LineChart>
        </div>
    );
};

export default ResultsChart;