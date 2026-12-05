import { useSelector } from "react-redux";

import {
    PlusCircle,
    Pencil,
    Trash2,
    RefreshCw,
    History
} from "lucide-react";

import "./Activity.css";

const activityTypes = {
    created: {
        icon: PlusCircle,
        label: "New project created",
        color: "#16a34a"
    },
    edited: {
        icon: Pencil,
        label: "Project details edited",
        color: "#d97706"
    },
    deleted: {
        icon: Trash2,
        label: "Project deleted",
        color: "#dc2626"
    },
    status_update: {
        icon: RefreshCw,
        label: "Project status updated",
        color: "#2563eb"
    }
};

function Activity() {

    const activities = useSelector(
        state => state.projects.activities
    );

    return (
        <div className="activity-page">

            <div className="activity-header">
                <h1>Recent Activity</h1>
                <p>Track project changes in real time.</p>
            </div>

            <div className="activity-container">

                <div className="activity-list-header">
                    <h3>Activity History</h3>
                    <span>{activities.length} events</span>
                </div>

                {activities.length === 0 ? (

                    <div className="activity-empty">
                        <History size={36} />
                        <h3>No activities yet</h3>
                        <p>Project changes will appear here.</p>
                    </div>

                ) : (

                    activities.map(activity => {

                        const config =
                            activityTypes[activity.type];

                        const Icon = config.icon;

                        return (
                            <div
                                className="activity-item"
                                key={activity.id}
                            >

                                <div
                                    className="activity-icon"
                                    style={{
                                        color: config.color
                                    }}
                                >
                                    <Icon size={20} />
                                </div>

                                <div className="activity-content">

                                    <h4>{activity.projectName}</h4>

                                    <p>{config.label}</p>

                                    {activity.type === "status_update" && (
                                        <p className="activity-status">
                                            {activity.oldStatus}
                                            {" → "}
                                            {activity.newStatus}
                                        </p>
                                    )}

                                    <div className="activity-meta">

                                        <span>
                                            {new Date(
                                                activity.timestamp
                                            ).toLocaleString()}
                                        </span>

                                        <span>·</span>

                                        <span>{activity.source}</span>

                                    </div>

                                </div>

                            </div>
                        );
                    })

                )}

            </div>

        </div>
    );
}

export default Activity;