import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

const resultData = [
    {
        "student_id": 1,
        "name": "Alice",
        "physics": 5,
        "chemistry": 90,
        "math": 88
    },
    {
        "student_id": 2,
        "name": "Bob",
        "physics": 92,
        "chemistry": 85,
        "math": 91
    },
    {
        "student_id": 3,
        "name": "Charlie",
        "physics": 78,
        "chemistry": 82,
        "math": 80
    },
    {
        "student_id": 4,
        "name": "David",
        "physics": 18,
        "chemistry": 86,
        "math": 92
    },
    {
        "student_id": 5,
        "name": "Eva",
        "physics": 95,
        "chemistry": 91,
        "math": 93
    },
    {
        "student_id": 6,
        "name": "Frank",
        "physics": 70,
        "chemistry": 78,
        "math": 85
    },
    {
        "student_id": 7,
        "name": "Grace",
        "physics": 91,
        "chemistry": 94,
        "math": 90
    },
    {
        "student_id": 8,
        "name": "Hank",
        "physics": 40,
        "chemistry": 72,
        "math": 75
    },
    {
        "student_id": 9,
        "name": "Ivy",
        "physics": 77,
        "chemistry": 80,
        "math": 78
    },
    {
        "student_id": 10,
        "name": "Jack",
        "physics": 89,
        "chemistry": 87,
        "math": 90
    }
]

const ResultsChart = () => {
    return (
        <div className="mx-4 md:mx-auto w-auto md:mt-40">
            <LineChart
                style={{ width: '100%', aspectRatio: 1.618, maxWidth: 800, margin: '0 auto' }}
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