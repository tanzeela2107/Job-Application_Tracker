import { Draggable } from "@hello-pangea/dnd";
import "./JobCard.css";

function JobCard({ job, index, onDelete }) {
  return (
    <Draggable draggableId={job.id.toString()} index={index}>
      {(provided) => (
        <div
          className="job-card"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="job-card-header">
            <h4>{job.role}</h4>
            <button className="delete-btn" onClick={() => onDelete(job.id)}>
              ✕
            </button>
          </div>

          <p className="company">{job.company}</p>
          {job.location && <span className="location">{job.location}</span>}
        </div>
      )}
    </Draggable>
  );
}

export default JobCard;
