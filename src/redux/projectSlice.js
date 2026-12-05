import { createSlice } from "@reduxjs/toolkit";
import mockProjects from "../data/mockProjects.js";

function prepareActivity(payload) {
    return {
        payload,
        meta: {
            id: crypto.randomUUID(),
            timestamp: new Date().toISOString()
        }
    };
}

function addActivity(state, action, details) {
    state.activities.unshift({
        id: action.meta.id,
        timestamp: action.meta.timestamp,
        ...details
    });

    if (state.activities.length > 50) {
        state.activities.pop();
    }
}

const projectSlice = createSlice({
    name: "projects",

    initialState: {
        items: mockProjects,
        activities: []
    },

    reducers: {

        addProject: {
            prepare: prepareActivity,

            reducer: (state, action) => {
                state.items.push(action.payload);

                addActivity(state, action, {
                    projectName: action.payload.name,
                    type: "created",
                    source: "Manual"
                });
            }
        },

        editProject: {
            prepare: prepareActivity,

            reducer: (state, action) => {
                const index = state.items.findIndex(
                    p => p.id === action.payload.id
                );

                if (index !== -1) {
                    state.items[index] = action.payload;

                    addActivity(state, action, {
                        projectName: action.payload.name,
                        type: "edited",
                        source: "Manual"
                    });
                }
            }
        },

        deleteProject: {
            prepare: prepareActivity,

            reducer: (state, action) => {
                const project = state.items.find(
                    p => p.id === action.payload
                );

                if (project) {
                    addActivity(state, action, {
                        projectName: project.name,
                        type: "deleted",
                        source: "Manual"
                    });

                    state.items = state.items.filter(
                        p => p.id !== action.payload
                    );
                }
            }
        },

        updateProjectStatus: {
            prepare: prepareActivity,

            reducer: (state, action) => {
                const project = state.items.find(
                    p => p.id === action.payload.id
                );

                if (
                    project &&
                    project.status !== action.payload.status
                ) {
                    addActivity(state, action, {
                        projectName: project.name,
                        type: "status_update",
                        oldStatus: project.status,
                        newStatus: action.payload.status,
                        source: "WebSocket"
                    });

                    project.status = action.payload.status;
                }
            }
        }
    }
});

export const {
    addProject,
    editProject,
    deleteProject,
    updateProjectStatus
} = projectSlice.actions;

export default projectSlice.reducer;