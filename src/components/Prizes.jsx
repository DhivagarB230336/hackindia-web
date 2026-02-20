import '../styles/Prizes.css';

const bringItems = [
  'Own medicine (if applicable)',
  'Laptop & charger',
  'College ID',
  'OD letter',
  'Authorization letter (mandatory)'
];

const provideItems = [
  'Extension box',
  'Internet connectivity',
  'Refreshments & stay',
  'Food & snacks',
  'Medical support in emergency'
];

const prizeItems = [
  { rank: '1st Prize', amount: '₹10,000' },
  { rank: '2nd Prize', amount: '₹7,500' },
  { rank: '3rd Prize', amount: '₹5,000' },
  { rank: 'Consolation Prize', amount: '₹3,000' }
];

function CardGrid({ title, items }) {
  return (
    <article className="card-block">
      <h3>{title}</h3>
      <div className="info-grid">
        {items.map((item) => (
          <div className="info-card" key={item}>
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}

function Prizes() {
  return (
    <section className="section" id="prizes">
      <div className="container prizes-layout">
        <CardGrid title="What to Bring" items={bringItems} />
        <CardGrid title="What We Provide" items={provideItems} />

        <article className="prize-pool">
          <h2>Prize Pool</h2>
          <p className="prize-total">Total Prize Pool: ₹25,000</p>
          <div className="prize-grid">
            {prizeItems.map((prize) => (
              <div className="prize-card" key={prize.rank}>
                <h4>{prize.rank}</h4>
                <p>{prize.amount}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Prizes;
