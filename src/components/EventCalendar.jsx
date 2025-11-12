import React, { useState } from "react";
import { Card, Badge, Button, ButtonGroup } from "react-bootstrap";
import { Calendar3, ListUl, Grid3x3Gap } from "react-bootstrap-icons";
import CountdownTimer from "./CountdownTimer";

function EventCalendar({ events, onEdit, onDelete, onEventExpire }) {
  const [viewMode, setViewMode] = useState("timeline"); // timeline, list, grid

  // Group events by date
  const groupEventsByDate = () => {
    const grouped = {};
    events.forEach((event) => {
      const date = event.date;
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(event);
    });
    return grouped;
  };

  // Format date to Vietnamese
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("vi-VN", options);
  };

  // Get month and day
  const getMonthDay = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.getMonth() + 1,
    };
  };

  // Check if event is today, upcoming, or past
  const getEventStatus = (dateString) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(dateString);
    eventDate.setHours(0, 0, 0, 0);

    if (eventDate.getTime() === today.getTime()) return "today";
    if (eventDate > today) return "upcoming";
    return "past";
  };

  const groupedEvents = groupEventsByDate();
  const sortedDates = Object.keys(groupedEvents).sort();

  // Timeline View
  const renderTimelineView = () => (
    <div className="timeline-container">
      {sortedDates.map((date, index) => {
        const status = getEventStatus(date);
        return (
          <div key={date} className="timeline-item">
            <div className="timeline-marker">
              <div className={`timeline-dot ${status}`}></div>
              {index < sortedDates.length - 1 && <div className="timeline-line"></div>}
            </div>
            <div className="timeline-content">
              <div className="timeline-date">
                <h6 className="mb-0">{formatDate(date)}</h6>
                {status === "today" && (
                  <Badge bg="success" className="ms-2">
                    Hôm nay
                  </Badge>
                )}
                {status === "past" && (
                  <Badge bg="secondary" className="ms-2">
                    Đã qua
                  </Badge>
                )}
              </div>
              <div className="timeline-events">
                {groupedEvents[date].map((event) => (
                  <Card key={event.id} className="event-card mb-2 shadow-sm">
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <h6 className="mb-0 fw-bold">{event.title}</h6>
                            {event.time && (
                              <Badge bg="info" className="small">
                                🕐 {event.time}
                              </Badge>
                            )}
                          </div>
                          {status === "today" && event.time && (
                            <div className="mb-2">
                              <CountdownTimer
                                eventDate={event.date}
                                eventTime={event.time}
                                onExpire={() => onEventExpire && onEventExpire(event.id)}
                              />
                            </div>
                          )}
                          <p className="text-muted mb-0 small">{event.description}</p>
                        </div>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-warning"
                            size="sm"
                            onClick={() => onEdit(event)}
                          >
                            Sửa
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => onDelete(event.id)}
                          >
                            Xóa
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );
      })}
      {sortedDates.length === 0 && (
        <div className="text-center text-muted py-5">
          <Calendar3 size={48} className="mb-3 opacity-50" />
          <p>Chưa có sự kiện nào trong lịch trình</p>
        </div>
      )}
    </div>
  );

  // Grid View
  const renderGridView = () => (
    <div className="row g-3">
      {events.map((event) => {
        const { day, month } = getMonthDay(event.date);
        const status = getEventStatus(event.date);
        return (
          <div key={event.id} className="col-md-6 col-lg-4">
            <Card className={`event-grid-card h-100 shadow-sm border-${status}`}>
              <Card.Body>
                <div className="d-flex gap-3">
                  <div className={`date-badge ${status}`}>
                    <div className="day">{day}</div>
                    <div className="month">Tháng {month}</div>
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-1">{event.title}</h6>
                    {event.time && (
                      <p className="text-info small mb-1">
                        <strong>🕐 {event.time}</strong>
                      </p>
                    )}
                    {status === "today" && event.time && (
                      <div className="mb-2">
                        <CountdownTimer
                          eventDate={event.date}
                          eventTime={event.time}
                          onExpire={() => onEventExpire && onEventExpire(event.id)}
                        />
                      </div>
                    )}
                    <p className="text-muted small mb-2">{event.description}</p>
                    <div className="d-flex gap-1">
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => onEdit(event)}
                      >
                        Sửa
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => onDelete(event.id)}
                      >
                        Xóa
                      </Button>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>
        );
      })}
      {events.length === 0 && (
        <div className="col-12 text-center text-muted py-5">
          <Grid3x3Gap size={48} className="mb-3 opacity-50" />
          <p>Chưa có sự kiện nào</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="event-calendar">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">📅 Lịch trình sự kiện</h5>
        <ButtonGroup size="sm">
          <Button
            variant={viewMode === "timeline" ? "primary" : "outline-primary"}
            onClick={() => setViewMode("timeline")}
          >
            <ListUl className="me-1" /> Timeline
          </Button>
          <Button
            variant={viewMode === "grid" ? "primary" : "outline-primary"}
            onClick={() => setViewMode("grid")}
          >
            <Grid3x3Gap className="me-1" /> Grid
          </Button>
        </ButtonGroup>
      </div>

      <div className="calendar-content">
        {viewMode === "timeline" && renderTimelineView()}
        {viewMode === "grid" && renderGridView()}
      </div>
    </div>
  );
}

export default EventCalendar;
