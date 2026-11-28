import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main>
      <section className="hero about-hero">
        <div className="hero-content">
          <span className="hero-tag">GET TO KNOW US</span>

          <h1>
            More Than Just <br />
            <span>A Property.</span>
          </h1>

          <p>
            We're here to make finding your place in Nigeria simpler, better,
            and more meaningful.
          </p>

          <div className="hero-buttons">
            <Link to="/properties">Explore Properties</Link>
            <Link to="/contact">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-image"></div>

        <div className="about-story-content">
          <span>OUR STORY</span>

          <h2>
            A Better Way to Find <span>Home.</span>
          </h2>

          <p>
            Haven NG was built around a simple idea: finding a home should feel
            exciting, not overwhelming.
          </p>

          <p>
            We aim to connect people with properties that suit their needs,
            aspirations, and lifestyles, while making the journey as smooth and
            straightforward as possible.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="section-heading">
          <span>WHAT DRIVES US</span>
          <h2>
            Built on Purpose. <span>Driven by People.</span>
          </h2>
          <p>Everything we do starts with the people we're here to serve.</p>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <span>01</span>
            <h3>Our Mission</h3>
            <p>
              To make finding exceptional properties across Nigeria a simpler,
              more transparent, and rewarding experience.
            </p>
          </div>

          <div className="value-card">
            <span>02</span>
            <h3>Our Vision</h3>
            <p>
              To become a trusted name in Nigerian real estate, helping more
              people find spaces they are proud to call home.
            </p>
          </div>
        </div>
      </section>

      <section className="about-advantages">
        <div className="section-heading">
          <span>THE HAVEN DIFFERENCE</span>
          <h2>
            Why Choose <span>Haven NG?</span>
          </h2>
          <p>A better property search starts with the right people.</p>
        </div>

        <div className="advantages-grid">
          <div className="advantage-card">
            <span>01</span>
            <h3>Quality Properties</h3>
            <p>
              Discover carefully selected properties that offer comfort,
              quality, and value.
            </p>
          </div>

          <div className="advantage-card">
            <span>02</span>
            <h3>Simple Experience</h3>
            <p>
              We make exploring properties and finding your next home
              straightforward and stress-free.
            </p>
          </div>

          <div className="advantage-card">
            <span>03</span>
            <h3>People First</h3>
            <p>
              Your needs and preferences come first. We're here to help you find
              a place that feels right.
            </p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-cta-content">
          <span>YOUR NEXT CHAPTER AWAITS</span>

          <h2>
            Ready to Find Your <span>Place?</span>
          </h2>

          <p>Let us help you discover a property that feels like home.</p>

          <Link to="/properties">Explore Our Properties</Link>
        </div>
      </section>
    </main>
  );
}

export default About;
