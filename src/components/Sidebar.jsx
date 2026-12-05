import { NavLink } from "react-router-dom";

import {
    Layers,
    LayoutDashboard,
    FolderKanban,
    ChartNoAxesCombined,
    Activity,
    X
} from "lucide-react";

export default function Sidebar({ isOpen, onClose }) {

    return (
        <aside
            id="dashboard-sidebar"
            className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
        >

            <div className="sidebar-header">

                <div className="brand">
                    <Layers size={28} />
                    <h2>Project<span>Flow</span></h2>
                </div>

                <button
                    className="sidebar-close"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                >
                    <X size={22} />
                </button>

            </div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="sidebar-nav">

                <NavLink to="/" end onClick={onClose}>
                    <LayoutDashboard size={19} />
                    Overview
                </NavLink>

                <NavLink to="/projects" onClick={onClose}>
                    <FolderKanban size={19} />
                    Projects
                </NavLink>

                <NavLink to="/analytics" onClick={onClose}>
                    <ChartNoAxesCombined size={19} />
                    Analytics
                </NavLink>

                <NavLink to="/activity" onClick={onClose}>
                    <Activity size={19} />
                    Activity
                </NavLink>

            </nav>

            <div className="sidebar-footer">

                <div className="avatar">PM</div>

                <div className="profile-info">
                    <h4>Project Manager</h4>
                    <p>Workspace admin</p>
                </div>

            </div>

        </aside>
    );
}