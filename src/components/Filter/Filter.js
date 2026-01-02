import "./Filter.css";

function Filter({ search, setSearch, status, setStatus }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by company or role"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
}

export default Filter;
