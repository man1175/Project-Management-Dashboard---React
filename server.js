import { WebSocketServer, WebSocket } from "ws";

const PORT = Number(process.env.PORT) || 8080;

const wss = new WebSocketServer({
    port: PORT,
    host: "0.0.0.0"
});

const statuses = [
    "Pending",
    "In Progress",
    "Completed",
    "On Hold"
];

wss.on("connection", (ws) => {

    console.log("Client connected");

    let projectIds = [];

    ws.on("message", (message) => {
        try {
            const ids = JSON.parse(message.toString());

            if (
                Array.isArray(ids) &&
                ids.every(id => typeof id === "string")
            ) {
                projectIds = ids;

                console.log("Received IDs:", projectIds);
            }

        } catch (error) {
            console.error("Invalid message:", error.message);
        }
    });

    const interval = setInterval(() => {

        if (projectIds.length === 0) return;

        if (ws.readyState !== WebSocket.OPEN) return;

        const id = projectIds[
            Math.floor(Math.random() * projectIds.length)
        ];

        const status = statuses[
            Math.floor(Math.random() * statuses.length)
        ];

        ws.send(JSON.stringify({ id, status }));

    }, 5000);

    ws.on("close", () => {
        clearInterval(interval);
        console.log("Client disconnected");
    });

    ws.on("error", (error) => {
        console.error("WebSocket error:", error.message);
    });

});

console.log(`WebSocket server running on port ${PORT}`);