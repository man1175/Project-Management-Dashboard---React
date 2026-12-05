import { useState } from "react";

export default function ProjectForm({
    project,
    onSubmit,
    onCancel
}) {
    const [name, setName] = useState(project?.name || "");
    const [status, setStatus] = useState(
        project?.status || "Pending"
    );

    function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim()) return;

        onSubmit({
            id: project?.id || crypto.randomUUID(),
            name: name.trim(),
            status: status,
            createdAt: project?.createdAt ||
                new Date().toISOString().split("T")[0]
        });
    }

    return (
        <form className="project-form" onSubmit={handleSubmit}>

            <h2>
                {project ? "Edit Project" : "Add Project"}
            </h2>

            <div>
                <label htmlFor="projectName">
                    Project Name
                </label>

                <input
                    id="projectName"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="projectStatus">
                    Status
                </label>

                <select
                    id="projectStatus"
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>On Hold</option>
                </select>
            </div>
       <div className="form-actions">

    <button
        type="button"
        className="secondary-btn"
        onClick={onCancel}
    >
        Cancel
    </button>

    <button type="submit" className="primary-btn">
        {project ? "Save Changes" : "Add Project"}
    </button>

    </div>

        </form>
    );
}