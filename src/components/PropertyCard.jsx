import { Link } from "react-router-dom";
function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <img src={property.image} alt={property.name} />

      <div className="property-info">
        <span className="property-type">{property.type}</span>

        <h3>{property.name}</h3>

        <p>{property.location}</p>

        <div className="property-details">
          <span>{property.bedrooms} Bedrooms</span>
          <span>{property.bathrooms} Bathrooms</span>
        </div>

        <h4>{property.price}</h4>
        <Link to={`/properties/${property.id}`}>View Property</Link>
      </div>
    </div>
  );
}

export default PropertyCard;
