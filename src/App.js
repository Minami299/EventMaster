import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EventPage from "./pages/EventPage";
import PastEvents from "./pages/PastEvents";

function App() {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true" ||
    sessionStorage.getItem("isLoggedIn") === "true";

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/events"
          element={isLoggedIn ? <EventPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/past-events"
          element={isLoggedIn ? <PastEvents /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<Navigate to="/events" />} />
      </Routes>
    </Router>
  );
}

export default App;
