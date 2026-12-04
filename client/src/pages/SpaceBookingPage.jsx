
import { useEffect, useState } from "react";
import api from "../api";

function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [loadingSpaces, setLoadingSpaces] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const today = new Date();
  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // Load available spaces from the backend
  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const response = await api.get("/spaces");
        setSpaces(response.data);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Could not load study spaces."
        );
        setMessageType("error");
      } finally {
        setLoadingSpaces(false);
      }
    };

    fetchSpaces();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.endTime <= formData.startTime) {
      setMessage("End time must be later than start time.");
      setMessageType("error");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in before booking a space.");
      setMessageType("error");
      return;
    }

    setSubmitting(true);

    try {
      await api.post(
        "/bookings",
        {
          spaceId: Number(formData.spaceId),
          date: formData.date,
          startTime: formData.startTime,
          endTime: formData.endTime,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Booking request submitted successfully!");
      setMessageType("success");

      setFormData({
        spaceId: "",
        date: "",
        startTime: "",
        endTime: "",
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      setMessage(
        Array.isArray(errorMessage)
          ? errorMessage.join(", ")
          : errorMessage || "Booking failed. Please try again."
      );
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="booking-container">
      <form className="booking-form" onSubmit={handleSubmit}>
        <h2>Book a Study Space</h2>
        <p>Select your preferred space and booking time.</p>

        {message && (
          <p role="alert" className={messageType}>
            {message}
          </p>
        )}

        <label htmlFor="spaceId">Select Space</label>
        <select
          id="spaceId"
          name="spaceId"
          value={formData.spaceId}
          onChange={handleChange}
          required
          disabled={loadingSpaces || spaces.length === 0}
        >
          <option value="">
            {loadingSpaces ? "Loading spaces..." : "Choose a space"}
          </option>

          {spaces.map((space) => (
            <option key={space.id} value={space.id}>
              {space.name}
            </option>
          ))}
        </select>

        <label htmlFor="date">Booking Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={localDate}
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

        <button
          type="submit"
          disabled={submitting || loadingSpaces || spaces.length === 0}
        >
          {submitting ? "Submitting..." : "Submit Booking"}
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
