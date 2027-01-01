const destinations = [
  {
    name: "Annapurna",
    region: "Gandaki Province",
    tag: "Mountain escapes",
    className: "destination-card destination-annapurna",
    mark: "01",
  },
  {
    name: "Pokhara",
    region: "Kaski District",
    tag: "Lakeside calm",
    className: "destination-card destination-pokhara",
    mark: "02",
  },
  {
    name: "Kathmandu Valley",
    region: "Bagmati Province",
    tag: "Living heritage",
    className: "destination-card destination-kathmandu",
    mark: "03",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h11M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Yatra home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">yatra<span>.</span><small>NEPAL, YOUR WAY</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#home">Home</a>
          <a className="nav-link" href="#destinations">Destinations</a>
          <a className="nav-link" href="#why-yatra">Why Yatra</a>
        </nav>
        <a className="nav-cta" href="#start">Plan your journey <ArrowIcon /></a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-texture" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE CLOSER TO THE HIMALAYAS</div>
          <h1 id="hero-title">Find your way<br />to <em>wonder.</em></h1>
          <p className="hero-description">From mountain mornings to temple-lined streets, your Nepal story starts here.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#destinations">Explore Nepal <ArrowIcon /></a>
            <a className="text-link" href="#why-yatra">Discover Yatra <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note"><span className="note-stars" aria-hidden="true">✳</span><span>Made for the curious.<br /><strong>Rooted in Nepal.</strong></span></div>
        </div>

        <div className="hero-art" role="img" aria-label="Illustrated Himalayan peaks at sunrise above a forested valley">
          <div className="sun-glow" />
          <div className="sun" />
          <div className="mountain mountain-back"><i /><b /></div>
          <div className="mountain mountain-mid"><i /><b /></div>
          <div className="mountain mountain-front"><i /><b /></div>
          <div className="valley" />
          <div className="pine pine-one"><i /><b /><span /></div>
          <div className="pine pine-two"><i /><b /><span /></div>
          <div className="pine pine-three"><i /><b /><span /></div>
          <div className="art-label"><span className="label-dot" /> 28° 23′ N &nbsp; 83° 49′ E <span className="label-place">ANNAPURNA, NEPAL</span></div>
          <div className="art-caption">A world that<br /><em>takes your breath.</em></div>
        </div>
        <div className="hero-bottom"><span>TRAVEL SLOW. FEEL MORE.</span><span className="scroll-cue">SCROLL TO EXPLORE <i>↓</i></span></div>
      </section>

      <section className="intro section-wrap" id="why-yatra">
        <div className="section-kicker"><span>01</span><i /> A JOURNEY, WELL BEGUN</div>
        <div className="intro-content">
          <h2>Nepal is more than<br />a place on the map.</h2>
          <div className="intro-aside"><p>It’s a feeling you carry home. Yatra brings the little details together, so you can spend less time figuring it out and more time being there.</p><a className="underlined-link" href="#destinations">Get to know Nepal <ArrowIcon /></a></div>
        </div>
        <div className="values-row">
          <div className="value"><span className="value-icon">⌁</span><div><h3>Made for your kind of trip</h3><p>Find a pace and path that feel like you.</p></div></div>
          <div className="value"><span className="value-icon">✳</span><div><h3>Local at heart</h3><p>Discover the places and people behind the postcards.</p></div></div>
          <div className="value"><span className="value-icon">↗</span><div><h3>Ready for the unexpected</h3><p>Keep the freedom to wander, with a little help along the way.</p></div></div>
        </div>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-wrap">
          <div className="destination-heading">
            <div><div className="section-kicker"><span>02</span><i /> PLACES TO FEEL SOMETHING</div><h2>Where will Nepal<br />take <em>you?</em></h2></div>
            <a className="underlined-link" href="#start">Explore all destinations <ArrowIcon /></a>
          </div>
          <div className="destination-grid">
            {destinations.map((destination) => (
              <a className={destination.className} href="#start" key={destination.name}>
                <span className="destination-number">{destination.mark}</span>
                <span className="destination-landscape" aria-hidden="true"><i /><b /><span /></span>
                <span className="destination-info"><span><small>{destination.tag}</small><strong>{destination.name}</strong><em>{destination.region}</em></span><span className="destination-arrow"><ArrowIcon /></span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="closing section-wrap" id="start">
        <div className="closing-sun" aria-hidden="true" />
        <span className="closing-kicker">YOUR NEXT CHAPTER IS OUT THERE</span>
        <h2>Come with an open heart.<br /><em>Leave with a thousand stories.</em></h2>
        <a className="button button-dark" href="#home">Start exploring <ArrowIcon /></a>
        <span className="closing-flower" aria-hidden="true">✳</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true"><span /></span><span className="brand-name">yatra<span>.</span><small>NEPAL, YOUR WAY</small></span></a>
        <p>Explore Nepal. Travel freely. Stay curious.</p>
        <span className="footer-copy">© Yatra Nepal</span>
      </footer>
    </main>
  );
}
