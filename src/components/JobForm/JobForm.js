import { useState } from "react";
import "./JobForm.css";

function JobForm({ onAddJob }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!company || !role) return;

    const newJob = {
      id: Date.now(),
      company,
      role,
      location,
      status: "Applied",
    };

    onAddJob(newJob);

    setCompany("");
    setRole("");
    setLocation("");
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Company name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location (optional)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button type="submit">Add Job</button>
    </form>
  );
}

export default JobForm;
