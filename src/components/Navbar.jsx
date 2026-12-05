import { useLocation } from "react-router-dom";
import { ChevronRight, Menu } from "lucide-react";

export default function Navbar({
    isSidebarOpen,
    onMenuClick
}) {

    const location = useLocation();

    const pageNames = {
        "/": "Overview",
        "/projects": "Projects",
        "/analytics": "Analytics",
        "/activity": "Activity"
    };

    const currentPage = pageNames[location.pathname];

    return (
        <header className="navbar">

            <div className="navbar-left">

                <button
                    className="menu-toggle"
                    onClick={onMenuClick}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isSidebarOpen}
                    aria-controls="dashboard-sidebar"
                >
                    <Menu size={24} />
                </button>

                <div className="breadcrumb">
                    <span>Workspace</span>
                    <ChevronRight size={16} />
                    <strong>{currentPage}</strong>
                </div>

            </div>

            {/* <div className="navbar-actions">
                <div className="avatar">PM</div>
            </div> */}

        </header>
    );
}