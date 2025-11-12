import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Button, Form, InputGroup, Alert, Modal } from "react-bootstrap";
import { Search, Funnel } from "react-bootstrap-icons";
import EventForm from "../components/EventForm";
import EventCalendar from "../components/EventCalendar";
import { useNavigate } from "react-router-dom";
import "../statics/EventCalendar.css";

const API_URL = "http://localhost:9999/events";

function EventPage() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, upcoming, past, today
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEventId, setDeleteEventId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get current user from storage
    const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setCurrentUser(user);
    }
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (!userStr) return;
    
    const user = JSON.parse(userStr);
    const res = await axios.get(`${API_URL}?userId=${user.id}`);
    
    // Filter out past events - only show today and upcoming events
    const now = new Date();
    
    const upcomingEvents = res.data.filter((event) => {
      const eventDate = new Date(event.date);
      
      // If event has a time, check if it hasn't passed yet
      if (event.time) {
        const [hours, minutes] = event.time.split(":").map(Number);
        eventDate.setHours(hours, minutes, 0, 0);
        return eventDate >= now; // Only events that haven't passed
      } else {
        // If no time specified, check if the date is today or in the future
        eventDate.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return eventDate >= today;
      }
    });
    
    setEvents(upcomingEvents.sort((a, b) => new Date(a.date) - new Date(b.date)));
  };

  const addEvent = async (event) => {
    const eventWithUser = {
      ...event,
      userId: currentUser.id
    };
    await axios.post(API_URL, eventWithUser);
    fetchEvents();
  };

  const updateEvent = async (event) => {
    await axios.put(`${API_URL}/${event.id}`, event);
    fetchEvents();
    setEditingEvent(null);
  };

  const deleteEvent = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchEvents();
    setShowDeleteModal(false);
    setDeleteEventId(null);
    showSuccess("Đã xóa sự kiện thành công!");
  };

  const handleEventExpire = async (eventId) => {
    // When countdown reaches zero, the event is automatically filtered out
    // because fetchEvents() only shows today and upcoming events
    // We just need to refresh the events list
    await fetchEvents();
    showSuccess("Sự kiện đã hết hạn và được chuyển vào danh sách sự kiện đã qua!");
  };

  const handleDeleteClick = (id) => {
    setDeleteEventId(id);
    setShowDeleteModal(true);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  // Filter and search events
  const getFilteredEvents = () => {
    let filtered = events;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply date filter
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (filterType === "today") {
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0);
        return eventDate.getTime() === today.getTime();
      });
    } else if (filterType === "upcoming") {
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0);
        return eventDate > today;
      });
    } else if (filterType === "past") {
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date);
        eventDate.setHours(0, 0, 0, 0);
        return eventDate < today;
      });
    }

    return filtered;
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const filteredEvents = getFilteredEvents();

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-gradient">📅 Quản lý Sự kiện</h2>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" onClick={() => navigate("/past-events")}>
            📚 Sự kiện đã qua
          </Button>
          <Button variant="outline-danger" onClick={handleLogout}>Đăng xuất</Button>
        </div>
      </div>

      {successMessage && (
        <Alert variant="success" dismissible onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      )}

      <Row className="mb-4">
        <Col md={4}>
          <EventForm 
            addEvent={(event) => {
              addEvent(event);
              showSuccess("Đã thêm sự kiện thành công!");
            }} 
            updateEvent={(event) => {
              updateEvent(event);
              showSuccess("Đã cập nhật sự kiện thành công!");
            }} 
            editingEvent={editingEvent} 
            onCancel={() => setEditingEvent(null)}
          />
        </Col>
        <Col md={8}>
          <div className="bg-white p-3 rounded-4 shadow-sm mb-3">
            <Row className="g-2">
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text>
                    <Search />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Tìm kiếm sự kiện..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text>
                    <Funnel />
                  </InputGroup.Text>
                  <Form.Select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">Tất cả sự kiện</option>
                    <option value="today">Hôm nay</option>
                    <option value="upcoming">Sắp diễn ra</option>
                    <option value="past">Đã qua</option>
                  </Form.Select>
                </InputGroup>
              </Col>
            </Row>
          </div>
          <EventCalendar 
            events={filteredEvents} 
            onEdit={setEditingEvent} 
            onDelete={handleDeleteClick}
            onEventExpire={handleEventExpire}
          />
        </Col>
      </Row>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Xác nhận xóa</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Bạn có chắc chắn muốn xóa sự kiện này không? Hành động này không thể hoàn tác.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Hủy
          </Button>
          <Button variant="danger" onClick={() => deleteEvent(deleteEventId)}>
            Xóa
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default EventPage;
