
import { useState } from "react";

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    setMessage("Booking details submitted successfully!");
    console.log("Booking details:", formData);
  };

  return (
    <div className="booking-container">
      <form className="booking-form" onSubmit={handleSubmit}>
        <h2>Book a Study Space</h2>
        <p>Select your preferred space and booking time.</p>

        {message && <p>{message}</p>}

        <label htmlFor="space">Select Space</label>
        <select
          id="space"
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="Study Room 1">Study Room 1</option>
          <option value="Study Room 2">Study Room 2</option>
          <option value="Computer Lab">Computer Lab</option>
          <option value="Discussion Room">Discussion Room</option>
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <label htmlFor="startTime">Start Time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End Time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
