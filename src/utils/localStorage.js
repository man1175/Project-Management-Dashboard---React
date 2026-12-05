const STORAGE_KEY = "projectflow-data";

export function loadState() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);

        if (data === null) {
            return undefined;
        }

        return JSON.parse(data);

    } catch (error) {
        console.error("Failed to load data:", error);
        return undefined;
    }
}

export function saveState(state) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );

    } catch (error) {
        console.error("Failed to save data:", error);
    }
}