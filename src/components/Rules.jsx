import '../styles/Rules.css';

const rulesSections = [
  {
    title: 'Team Formation',
    points: [
      'Each team must have 2 to 4 participants from recognized institutions.',
      'Cross-disciplinary teams are encouraged for diverse problem-solving.'
    ]
  },
  {
    title: 'Project Development',
    points: [
      'Projects must be built during the hackathon window.',
      'Using open-source libraries is allowed; pre-built full solutions are not.'
    ]
  },
  {
    title: 'Submission Requirements',
    points: [
      'Submit project source code, demo link/video, and presentation deck before final review.',
      'Teams must be available for all reviews and final presentation slots.'
    ]
  },
  {
    title: 'Judging Criteria',
    points: [
      'Innovation & Creativity – 30%',
      'Technical Complexity – 25%',
      'Impact & Practicality – 25%',
      'Presentation & Clarity – 20%'
    ]
  },
  {
    title: 'Event Conduct',
    points: [
      'Maintain discipline and collaborate respectfully with peers and mentors.',
      'Minimum 2 team members must remain in the hall during night rest.'
    ]
  },
  {
    title: 'General Rules',
    points: [
      'Carry valid ID cards and authorization documents throughout the event.',
      'Any malpractice or misconduct may lead to immediate disqualification.'
    ]
  }
];

function Rules() {
  return (
    <section className="section" id="rules">
      <div className="container">
        <h2>Rules & Guidelines</h2>
        <div className="rules-grid">
          {rulesSections.map((section) => (
            <article key={section.title} className="rule-card">
              <h3>{section.title}</h3>
              <ul>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Rules;
