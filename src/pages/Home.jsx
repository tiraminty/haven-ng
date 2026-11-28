import LocationCard from "../components/LocationCard";
import locations from "../data/locations";
import FeatureCard from "../components/FeatureCard";
import features from "../data/features";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero home-hero">
        <div className="hero-content">
          <span className="hero-tag">YOUR HOME, YOUR FUTURE</span>

          <h1>
            Find a Place <br />
            to Call <span>Yours.</span>
          </h1>

          <p>
            Discover exceptional properties across Nigeria. From modern
            apartments to luxurious homes, your next chapter starts here.
          </p>

          <div className="hero-buttons">
            <Link to="/properties#all-properties">Explore Properties</Link>
            <Link to="/about">Learn More</Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="featured-properties">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>
            Featured <span>Properties</span>
          </h2>
          <p>
            Discover handpicked properties that combine comfort, elegance and
            exceptional living.
          </p>
        </div>

        <div className="property-grid">
          {properties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="view-all-properties">
          <Link to="/properties#all-properties">View All Properties</Link>
        </div>
      </section>

      {/* WHY CHOOSE HAVEN */}
      <section className="why-choose">
        <div className="section-heading">
          <span>THE HAVEN DIFFERENCE</span>
          <h2>
            More Than Just <span>Real Estate.</span>
          </h2>
          <p>
            Finding your perfect home should feel just as exceptional as living
            in it.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </section>

      {/* POPULAR LOCATIONS */}
      <section className="popular-locations" id="popular-locations">
        <div className="section-heading">
          <span>EXPLORE NIGERIA</span>
          <h2>
            Discover Prime <span>Locations.</span>
          </h2>
          <p>
            Explore exceptional properties in some of Nigeria's most
            sought-after neighbourhoods.
          </p>
        </div>

        <div className="locations-grid">
          {locations.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">
        <div className="home-cta-content">
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            Ready to Find Your <span>Place?</span>
          </h2>
          <p>
            Let us help you discover a home that perfectly matches your
            lifestyle.
          </p>

          <Link to="/properties#all-properties">Explore Our Properties</Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
