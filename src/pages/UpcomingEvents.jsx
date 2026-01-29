import { useEffect, useState } from "react";
import API from "../services/api";

function UpcomingEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get("/events/upcoming")
      .then(res => setEvents(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Upcoming Events</h2>
      <button onClick={handleLogout} className="logout-btn">
         Logout
      </button>


      {events.map(event => (
        <div key={event._id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p>{event.location}</p>
        </div>
      ))}
    </div>
  );
}

export default UpcomingEvents;