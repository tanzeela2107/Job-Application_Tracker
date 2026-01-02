import { DragDropContext } from "@hello-pangea/dnd";
import Column from "../Column/Column";
import JobCard from "../JobCard/JobCard";
import "./JobBoard.css";

function JobBoard({ jobs, setJobs, onDelete }) {
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    setJobs((prev) =>
      prev.map((job) =>
        job.id.toString() === draggableId
          ? { ...job, status: destination.droppableId }
          : job
      )
    );
  };

  const renderJobs = (status) =>
    jobs
      .filter((job) => job.status === status)
      .map((job, index) => (
        <JobCard key={job.id} job={job} index={index} onDelete={onDelete} />
      ));

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="board">
        <Column title="Applied" color="blue" id="Applied">
          {renderJobs("Applied")}
        </Column>
        <Column title="Interview" color="yellow" id="Interview">
          {renderJobs("Interview")}
        </Column>
        <Column title="Offer" color="green" id="Offer">
          {renderJobs("Offer")}
        </Column>
        <Column title="Rejected" color="red" id="Rejected">
          {renderJobs("Rejected")}
        </Column>
      </div>
    </DragDropContext>
  );
}

export default JobBoard;
