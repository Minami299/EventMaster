import React from "react";
import { Table, Button } from "react-bootstrap";

function EventList({ events, onEdit, onDelete }) {
  return (
    <div className="rounded-4 bg-white p-3 shadow-sm">
      <h5 className="mb-3">📋 Danh sách sự kiện</h5>
      {events.length === 0 ? (
        <p className="text-muted">Chưa có sự kiện nào.</p>
      ) : (
        <Table hover responsive className="align-middle">
          <thead className="table-light">
            <tr>
              <th>Tên sự kiện</th>
              <th>Ngày</th>
              <th>Mô tả</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev.id}>
                <td>{ev.title}</td>
                <td>{ev.date}</td>
                <td>{ev.description}</td>
                <td>
                  <Button variant="warning" size="sm" className="me-2" onClick={() => onEdit(ev)}>Sửa</Button>
                  <Button variant="danger" size="sm" onClick={() => onDelete(ev.id)}>Xóa</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default EventList;
