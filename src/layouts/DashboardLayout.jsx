import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="dashboard-layout">

            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="main-area">

                <Navbar
                    isSidebarOpen={isSidebarOpen}
                    onMenuClick={() => setIsSidebarOpen(
                        prev => !prev
                    )}
                />

                <main className="page-content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}