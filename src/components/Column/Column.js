import { Droppable } from "@hello-pangea/dnd";
import "./Column.css";

function Column({ title, color, id, children }) {
  return (
    <div className="column">
      <h2 className={`column-title ${color}`}>{title}</h2>

      <Droppable droppableId={id}>
        {(provided) => (
          <div
            className="column-body"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {children && children.length > 0 ? (
              children
            ) : (
              <p className="empty-text">No jobs</p>
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default Column;
