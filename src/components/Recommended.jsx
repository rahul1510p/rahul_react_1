import { useEffect, useState } from "react";
import EventCard from "./EventCard";

export default function Recommended() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("https://gg-backend-assignment.azurewebsites.net/api/Events?type=reco")
      .then(res => res.json())
      .then(data => setEvents(data.events.slice(0, 8)));
  }, []);

  return (
    <div className="recommended">
      <h3>Recommended Shows</h3>

      <div className="scroll-container">
        {events.map((e, i) => (
          <EventCard key={i} event={e} />
        ))}
      </div>
    </div>
  );
}