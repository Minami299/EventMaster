import React, { useEffect, useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

function EventForm({ addEvent, updateEvent, editingEvent, onCancel }) {
  const [event, setEvent] = useState({ title: "", date: "", time: "", description: "" });

  useEffect(() => {
    if (editingEvent) setEvent(editingEvent);
    else setEvent({ title: "", date: "", time: "", description: "" });
  }, [editingEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEvent) updateEvent(event);
    else addEvent(event);
    setEvent({ title: "", date: "", time: "", description: "" });
  };

  return (
    <Card className="shadow-sm border-0 rounded-4 p-3 bg-gradient-light">
      <Card.Body>
        <h5 className="mb-3">{editingEvent ? "✏️ Sửa sự kiện" : "➕ Thêm sự kiện"}</h5>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-2">
            <Form.Control
              type="text"
              placeholder="Tên sự kiện"
              value={event.title}
              onChange={(e) => setEvent({ ...event, title: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="small text-muted mb-1">Ngày</Form.Label>
            <Form.Control
              type="date"
              value={event.date}
              onChange={(e) => setEvent({ ...event, date: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label className="small text-muted mb-1">Thời gian (tùy chọn)</Form.Label>
            <Form.Control
              type="time"
              value={event.time || ""}
              onChange={(e) => setEvent({ ...event, time: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Mô tả sự kiện"
              value={event.description}
              onChange={(e) => setEvent({ ...event, description: e.target.value })}
            />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button variant="success" type="submit" className="flex-grow-1">
              {editingEvent ? "Cập nhật" : "Thêm mới"}
            </Button>
            {editingEvent && (
              <Button variant="secondary" onClick={onCancel}>
                Hủy
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default EventForm;
