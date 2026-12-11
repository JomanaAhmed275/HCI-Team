function StatCard({ icon, label, value, note, progress }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <strong>{value}</strong>
        {progress ? (
          <div className="progress-track stat-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        ) : (
          <small>{note}</small>
        )}
      </div>
    </article>
  );
}

export default StatCard;
