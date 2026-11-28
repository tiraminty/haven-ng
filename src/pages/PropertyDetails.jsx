import { useParams, Link } from "react-router-dom";
import properties from "../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return <h2>Property not found.</h2>;
  }

  return (
    <main className="property-details-page">
      <div className="property-breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/properties">Properties</Link>
        <span>/</span>
        <span>{property.name}</span>
      </div>

      <section className="property-heading">
        <div>
          <span className="property-type">{property.type}</span>
          <h1>{property.name}</h1>
          <p>{property.location}</p>
        </div>

        <div className="property-heading-price">
          <span>Asking Price</span>
          <h2>{property.price}</h2>
        </div>
      </section>

      <section className="property-gallery">
        <img src={property.image} alt={property.name} />
      </section>

      <section className="property-lower-layout">
        <div className="property-overview">
          <span>PROPERTY OVERVIEW</span>
          <h2>About This Property</h2>
          <p>{property.description}</p>

          <div className="property-details-features">
            <div>
              <strong>{property.bedrooms}</strong>
              <span>Bedrooms</span>
            </div>

            <div>
              <strong>{property.bathrooms}</strong>
              <span>Bathrooms</span>
            </div>

            <div className="type-property">
              <strong>{property.propertyType}</strong>
              <span>Property Type</span>
            </div>
          </div>
        </div>

        <aside className="property-enquiry">
          <span>INTERESTED IN THIS PROPERTY?</span>
          <h3>Make It Yours.</h3>
          <p>
            Speak with our team and take the next step towards your new home.
          </p>
          <Link
            to={`/contact?property=${encodeURIComponent(property.name)}`}
            className="contact-agent-btn"
          >
            Contact Agent
          </Link>
        </aside>
      </section>
    </main>
  );
}

export default PropertyDetails;
