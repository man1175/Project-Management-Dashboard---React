import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    addProject,
    editProject,
    deleteProject
} from "../redux/projectSlice.js";

import ProjectForm from "../components/ProjectForm.jsx";

import { Plus, Pencil, Trash2, Folder } from "lucide-react";
import "./Projects.css";



export default function Projects() {

    const projects = useSelector(
        state => state.projects.items
    );

    const dispatch = useDispatch();

    const [showForm, setShowForm] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    function handleAdd() {
        setSelectedProject(null);
        setShowForm(true);
    }

    function handleEdit(project) {
        setSelectedProject(project);
        setShowForm(true);
    }

    function handleDelete(id) {
        if (window.confirm("Delete this project?")) {
            dispatch(deleteProject(id));
        }
    }

    function handleSubmit(project) {

        if (selectedProject) {
            dispatch(editProject(project));
        } else {
            dispatch(addProject(project));
        }

        setShowForm(false);
        setSelectedProject(null);
    }

    //Search & filter functionality
    const filteredProjects = projects.filter(project => {

    const matchesSearch = project.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesStatus =
        statusFilter === "All" ||
        project.status === statusFilter;

    return matchesSearch && matchesStatus;
    });

    return (
    <div className="projects-page">

        <div className="projects-header">
            <div>
                <h1>Projects</h1>
                <p>Manage and organize your projects.</p>
            </div>

            <button
                className="primary-btn"
                onClick={handleAdd}
            >
                <Plus size={18} />
                Add Project
            </button>
        </div>

        {showForm && (
            <ProjectForm
                key={selectedProject?.id || "new"}
                project={selectedProject}
                onSubmit={handleSubmit}
                onCancel={() => setShowForm(false)}
            />
        )}

        <div className="projects-container">

            <div className="table-header">
                <h3>All Projects</h3>
                <span>{projects.length} projects</span>
            </div>

                <div className="project-filters">

                    <input
                        type="search"
                        placeholder="Search projects..."
                        aria-label="Search projects"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="On Hold">On Hold</option>
                    </select>

                </div>

            <div className="table-wrapper">
                <table className="projects-table">

                    <thead>
                        <tr>
                            <th>Project Name</th>
                            <th>Status</th>
                            <th>Created On</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                       {filteredProjects.map(project => (
                            <tr key={project.id}>

                                <td>
                                    <div className="project-name">
                                        <Folder size={18} />
                                        {project.name}
                                    </div>
                                </td>

                                <td>
                                    <span className={`status-badge ${
                                        project.status
                                            .toLowerCase()
                                            .replaceAll(" ", "-")
                                    }`}>
                                        {project.status}
                                    </span>
                                </td>

                                <td>{project.createdAt}</td>

                                <td>
                                    <div className="project-actions">

                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(project)}
                                            aria-label={`Edit ${project.name}`}
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(project.id)}
                                            aria-label={`Delete ${project.name}`}
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))}

                            {filteredProjects.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="empty-state">
                                        No matching projects found.
                                    </td>
                                </tr>
                            )}
                    </tbody>

                </table>
            </div>

                <div className="table-footer">
                    Showing {filteredProjects.length} of {projects.length} projects
                </div>

        </div>

    </div>
);
}