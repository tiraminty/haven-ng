import { Link } from "react-router-dom";

function LocationCard({ location }) {
  return (
    <Link
      to={`/properties?location=${encodeURIComponent(location.name)}#all-properties`}
      className="location-card"
    >
      <img src={location.image} alt={location.name} />

      <div className="location-info">
        <h3>{location.name}</h3>
        <p>{location.properties} Properties</p>
      </div>
    </Link>
  );
}

export default LocationCard;
