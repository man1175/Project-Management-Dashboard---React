function StatCard({ title, value, icon, color }) {
    return (
        <div className="stat-card">

            <div
                className="stat-icon"
                style={{ color: color }}
            >
                {icon}
            </div>

            <p>{title}</p>

            <h2>{value}</h2>

        </div>
    );
}

export default StatCard;