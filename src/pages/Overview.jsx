import { useSelector } from "react-redux";

import {
    Folder,
    Clock,
    CheckCircle,
    Hourglass,
    PauseCircle
} from "lucide-react";

import StatCard from "../components/StatCard.jsx";
import "./Overview.css";

function Overview() {

    const projects = useSelector(
        state => state.projects.items
    );

    const total = projects.length;

    const inProgress = projects.filter(
        p => p.status === "In Progress"
    ).length;

    const completed = projects.filter(
        p => p.status === "Completed"
    ).length;

    const pending = projects.filter(
        p => p.status === "Pending"
    ).length;

    const onHold = projects.filter(
        p => p.status === "On Hold"
    ).length;

    const completionRate = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return (
        <div className="overview-page">

            <div className="overview-header">
                <h1>Project Overview</h1>
                <p>Track and manage your projects in real time.</p>
            </div>

            <div className="stats-grid">

                <StatCard
                    title="Total Projects"
                    value={total}
                    icon={<Folder />}
                    color="#f97316"
                />

                <StatCard
                    title="In Progress"
                    value={inProgress}
                    icon={<Clock />}
                    color="#2563eb"
                />

                <StatCard
                    title="Completed"
                    value={completed}
                    icon={<CheckCircle />}
                    color="#16a34a"
                />

                <StatCard
                    title="Pending"
                    value={pending}
                    icon={<Hourglass />}
                    color="#d97706"
                />

                <StatCard
                    title="On Hold"
                    value={onHold}
                    icon={<PauseCircle />}
                    color="#9333ea"
                />

            </div>

            <div className="completion-card">

                <h3>Project Completion Rate</h3>

                <p>{completed} of {total} projects completed</p>

                <div className="progress-container">

                    <div
                        className="progress-fill"
                        style={{ width: `${completionRate}%` }}
                    />

                </div>

                <h2>{completionRate}%</h2>

            </div>

        </div>
    );
}

export default Overview;