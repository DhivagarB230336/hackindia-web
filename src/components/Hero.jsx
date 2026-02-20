import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="container hero__content">
        <p className="hero__eyebrow">24-Hour Coding Challenge</p>
        <h1>HackIndia Hackathon 2026</h1>
        <p className="hero__tagline">Innovate. Build. Impact.</p>
        <a className="btn-primary" href="#contact">
          Register Now
        </a>
      </div>
    </section>
  );
}

export default Hero;
