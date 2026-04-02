import { useEffect, useState } from "react";
import EventCard from "./EventCard";

export default function Upcoming() {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, [page]);

  const fetchData = async () => {
    const res = await fetch(
      `https://gg-backend-assignment.azurewebsites.net/api/Events?page=${page}&type=upcoming`
    );
    const data = await res.json();

    setEvents(prev => [...prev, ...data.events]);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100
      ) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="upcoming">
      <h3>Upcoming Events</h3>

      <div className="event-list">
        {events.map((e, i) => (
          <EventCard key={i} event={e} />
        ))}
      </div>
    </div>
  );
}