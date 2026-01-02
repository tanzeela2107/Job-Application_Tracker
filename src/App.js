import Header from "./components/Header/Header";
import Stats from "./components/Stats/Stats";
import JobBoard from "./components/Board/JobBoard";
import JobForm from "./components/JobForm/JobForm";
import Filter from "./components/Filter/Filter";
import initialJobs from "./data/initialJobs";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [jobs, setJobs] = useLocalStorage("jobs", initialJobs);
  const [search, setSearch] = useLocalStorage("search", "");
  const [statusFilter, setStatusFilter] = useLocalStorage("status", "All");

  const addJob = (job) => {
    setJobs((prev) => [...prev, job]);
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <Header />
      <JobForm onAddJob={addJob} />

      <Filter
        search={search}
        setSearch={setSearch}
        status={statusFilter}
        setStatus={setStatusFilter}
      />

      <Stats jobs={filteredJobs} />

      <JobBoard jobs={filteredJobs} setJobs={setJobs} onDelete={deleteJob} />
    </div>
  );
}

export default App;
