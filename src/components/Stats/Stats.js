import "./Stats.css";

function Stats({ jobs }) {
  return (
    <div className="stats">
      <div className="stat-card">
        <span>Total</span>
        <strong>{jobs.length}</strong>
      </div>

      <div className="stat-card">
        <span>Interviews</span>
        <strong>{jobs.filter((j) => j.status === "Interview").length}</strong>
      </div>

      <div className="stat-card">
        <span>Offers</span>
        <strong>{jobs.filter((j) => j.status === "Offer").length}</strong>
      </div>

      <div className="stat-card">
        <span>Rejected</span>
        <strong>{jobs.filter((j) => j.status === "Rejected").length}</strong>
      </div>
    </div>
  );
}

export default Stats;
