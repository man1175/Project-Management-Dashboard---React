import { useSelector } from "react-redux";

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import "./Analytics.css";

function Analytics() {

    const projects = useSelector(
        state => state.projects.items
    );

    const statuses = [
        "In Progress",
        "Completed",
        "Pending",
        "On Hold"
    ];

    const colors = [
        "#2563eb",
        "#16a34a",
        "#d97706",
        "#9333ea"
    ];

    const chartData = statuses.map(status => ({
        name: status,
        value: projects.filter(
            p => p.status === status
        ).length
    }));

    return (
        <div className="analytics-page">

            <div className="analytics-header">
                <h1>Project Analytics</h1>
                <p>Visualize project distribution and status.</p>
            </div>

            <div className="analytics-grid">

                <div className="chart-card">

                    <h3>Project Status Distribution</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <PieChart>

                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={90}
                                label
                            >
                                {chartData.map((item, index) => (
                                    <Cell
                                        key={item.name}
                                        fill={colors[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                <div className="chart-card">

                    <h3>Projects by Status</h3>

                    <ResponsiveContainer width="100%" height={300}>

                        <BarChart data={chartData}>

                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />

                            <Bar dataKey="value" name="Projects">

                                {chartData.map((item, index) => (
                                    <Cell
                                        key={item.name}
                                        fill={colors[index]}
                                    />
                                ))}

                            </Bar>

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>
    );
}

export default Analytics;