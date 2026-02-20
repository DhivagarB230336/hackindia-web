import '../styles/Schedule.css';

const dayOneEvents = [
  'Registration & Deck Submission – On or before 9:30 AM',
  'Inauguration – 10:00 AM',
  'Hall Allotment – 11:00 AM',
  'Hackathon Start – 12:00 PM',
  'Lunch – 1:00 PM to 1:45 PM',
  '1st Review – 3:00 PM',
  'Snacks – 4:30 PM to 5:00 PM',
  'Dinner – 8:00 PM to 8:45 PM',
  'Midnight Snacks – 11:00 PM to 11:30 PM',
  '2nd Review – 12:00 AM'
];

const dayTwoEvents = [
  'Refreshments – 6:00 AM to 7:00 AM',
  'Breakfast – 8:00 AM',
  'Final Review – 10:00 AM',
  'Hackathon Ends – 12:00 PM',
  'Conclusion Program – 1:00 PM'
];

function TimelineColumn({ title, events, dayClass }) {
  return (
    <article className={`timeline-column ${dayClass}`}>
      <h3>{title}</h3>
      <div className="timeline-list">
        {events.map((event) => (
          <div className="timeline-card" key={event}>
            <p>{event}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function Schedule() {
  return (
    <section className="section" id="schedule">
      <div className="container">
        <h2>Event Schedule</h2>
        <p className="section-intro">A carefully planned 24-hour innovation sprint.</p>
        <div className="timeline-grid">
          <TimelineColumn title="Day 1" events={dayOneEvents} dayClass="day-one" />
          <TimelineColumn title="Day 2" events={dayTwoEvents} dayClass="day-two" />
        </div>
      </div>
    </section>
  );
}

export default Schedule;
