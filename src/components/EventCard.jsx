export default function EventCard({ event }) {
  return (
    <div className="card">
      <img src={event.img_url} alt="" />
      <h4>{event.eventName}</h4>
      <p>{event.cityName}</p>
    </div>
  );
}