import React from "react";

function EventItem({ event, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-4 shadow-sm mb-3 d-flex justify-content-between align-items-center">
      <div>
        <h5 className="fw-bold">{event.title}</h5>
        <p className="text-muted mb-1">{event.date}</p>
        <p>{event.description}</p>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-warning btn-sm" onClick={() => onEdit(event)}>Sửa</button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(event.id)}>Xóa</button>
      </div>
    </div>
  );
}

export default EventItem;
