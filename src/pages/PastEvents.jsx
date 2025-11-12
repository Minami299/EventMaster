import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Button, Card, Badge, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar3, Trash3 } from "react-bootstrap-icons";
import "../statics/EventCalendar.css";

const API_URL = "http://localhost:9999/events";

function PastEvents() {
  const [pastEvents, setPastEvents] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchPastEvents();
  }, []);

  const fetchPastEvents = async () => {
    const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (!userStr) return;
    
    const user = JSON.parse(userStr);
    const res = await axios.get(`${API_URL}?userId=${user.id}`);
    
    // Filter only past events (including today's events that have passed)
    const now = new Date();
    
    const filtered = res.data.filter((event) => {
      const eventDate = new Date(event.date);
      
      // If event has a time, check if it has passed
      if (event.time) {
        const [hours, minutes] = event.time.split(":").map(Number);
        eventDate.setHours(hours, minutes, 0, 0);
        return eventDate < now; // Event time has passed
      } else {
        // If no time specified, check if the date is before today
        eventDate.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return eventDate < today;
      }
    });
    
    // Sort by date descending (newest first)
    setPastEvents(filtered.sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const deleteEvent = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sự kiện này?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchPastEvents();
      showSuccess("Đã xóa sự kiện thành công!");
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const getMonthDay = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.getMonth() + 1,
    };
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <Button variant="outline-secondary" onClick={() => navigate("/events")}>
            <ArrowLeft className="me-2" />
            Quay lại
          </Button>
          <h2 className="fw-bold text-gradient mb-0">📚 Sự kiện đã qua</h2>
        </div>
        <Button variant="outline-danger" onClick={handleLogout}>Đăng xuất</Button>
      </div>

      {successMessage && (
        <Alert variant="success" dismissible onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      )}

      {pastEvents.length === 0 ? (
        <div className="text-center text-muted py-5">
          <Calendar3 size={64} className="mb-3 opacity-50" />
          <h5>Chưa có sự kiện nào đã qua</h5>
          <p>Các sự kiện đã kết thúc sẽ được lưu trữ tại đây</p>
        </div>
      ) : (
        <Row className="g-3">
          {pastEvents.map((event) => {
            const { day, month } = getMonthDay(event.date);
            return (
              <Col key={event.id} md={6} lg={4}>
                <Card className="event-grid-card h-100 shadow-sm border-past">
                  <Card.Body>
                    <div className="d-flex gap-3">
                      <div className="date-badge past">
                        <div className="day">{day}</div>
                        <div className="month">Tháng {month}</div>
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="fw-bold mb-0">{event.title}</h6>
                          <Badge bg="secondary" className="ms-2">Đã qua</Badge>
                        </div>
                        {event.time && (
                          <p className="text-muted small mb-1">
                            <strong>🕐 {event.time}</strong>
                          </p>
                        )}
                        <p className="text-muted small mb-2">{event.description}</p>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => deleteEvent(event.id)}
                          >
                            <Trash3 className="me-1" />
                            Xóa
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      <div className="mt-4 text-center">
        <p className="text-muted small">
          Tổng số sự kiện đã qua: <strong>{pastEvents.length}</strong>
        </p>
      </div>
    </Container>
  );
}

export default PastEvents;
