import React, { useState, useEffect } from "react";
import { Badge } from "react-bootstrap";

function CountdownTimer({ eventDate, eventTime, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Parse event date and time
      const [hours, minutes] = eventTime ? eventTime.split(":").map(Number) : [23, 59];
      const targetDate = new Date(eventDate);
      targetDate.setHours(hours, minutes, 0, 0);

      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsExpired(true);
        if (onExpire && !isExpired) {
          onExpire();
        }
        return null;
      }

      const hoursLeft = Math.floor(difference / (1000 * 60 * 60));
      const minutesLeft = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const secondsLeft = Math.floor((difference % (1000 * 60)) / 1000);

      return {
        hours: hoursLeft,
        minutes: minutesLeft,
        seconds: secondsLeft,
      };
    };

    // Calculate immediately
    const time = calculateTimeLeft();
    setTimeLeft(time);

    // Update every second
    const timer = setInterval(() => {
      const time = calculateTimeLeft();
      setTimeLeft(time);
    }, 1000);

    return () => clearInterval(timer);
  }, [eventDate, eventTime, onExpire, isExpired]);

  if (isExpired) {
    return (
      <Badge bg="danger" className="countdown-badge expired">
        ⏰ Đã hết hạn
      </Badge>
    );
  }

  if (!timeLeft) {
    return null;
  }

  const { hours, minutes, seconds } = timeLeft;
  const isUrgent = hours === 0 && minutes < 30;

  return (
    <Badge 
      bg={isUrgent ? "danger" : "warning"} 
      className={`countdown-badge ${isUrgent ? "urgent" : ""}`}
    >
      ⏱️ Còn lại: {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
    </Badge>
  );
}

export default CountdownTimer;
