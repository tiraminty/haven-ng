import "./Properties.css";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties";
import CustomDropdown from "../components/CustomDropdown";
import { useState } from "react";

function Properties() {
    const initialLocation =
      new URLSearchParams(window.location.search)
        .get("location")
        ?.toLowerCase()
        .trim()
        .replace(/\s+/g, "-") || "";
        
  const [location, setLocation] = useState(initialLocation);
  const [propertyType, setPropertyType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [searchFilters, setSearchFilters] = useState({
    location: initialLocation,
    propertyType: "",
    maxPrice: "",
  });

  const filteredProperties = properties.filter((property) => {
    const matchesLocation =
      !searchFilters.location ||
      property.location
        .toLowerCase()
        .includes(searchFilters.location.replace("-", " "));

    const matchesType =
      !searchFilters.propertyType ||
      property.propertyType === searchFilters.propertyType;

    const matchesPrice =
      !searchFilters.maxPrice ||
      property.priceValue <= Number(searchFilters.maxPrice);

    return matchesLocation && matchesType && matchesPrice;
  });

  function clearFilters() {
    setLocation("");
    setPropertyType("");
    setMaxPrice("");

    setSearchFilters({
      location: "",
      propertyType: "",
      maxPrice: "",
    });
  }

  return (
    <main className="properties-page">
      <section className="hero properties-hero">
        <div className="hero-content">
          <span className="hero-tag">FIND YOUR PERFECT PROPERTY</span>
          <h1>
            Explore Our <span>Properties.</span>
          </h1>
          <p>
            Discover exceptional homes and investment opportunities across
            Nigeria.
          </p>
        </div>
      </section>

      <section className="all-properties" id="all-properties">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>
            Find Your Next <span>Home.</span>
          </h2>
          <p>Explore our carefully selected collection of properties.</p>
        </div>

        <div className="properties-results">
          <h3>Explore Available Properties</h3>
          <p>Showing {filteredProperties.length} properties</p>
        </div>

        <div className="property-filters">
          <CustomDropdown
            label="Location"
            placeholder="All Locations"
            value={location}
            onChange={setLocation}
            options={[
              { value: "", label: "All Locations" },
              { value: "lekki", label: "Lekki" },
              { value: "victoria-island", label: "Victoria Island" },
              { value: "ikoyi", label: "Ikoyi" },
              { value: "abuja", label: "Abuja" },
            ]}
          />

          <CustomDropdown
            label="Property Type"
            placeholder="All Types"
            value={propertyType}
            onChange={setPropertyType}
            options={[
              { value: "", label: "All Types" },
              { value: "apartment", label: "Apartment" },
              { value: "duplex", label: "Duplex" },
              { value: "house", label: "House" },
            ]}
          />

          <CustomDropdown
            label="Maximum Price"
            placeholder="Any Price"
            value={maxPrice}
            onChange={setMaxPrice}
            options={[
              { value: "", label: "Any Price" },
              { value: "50000000", label: "₦50 Million" },
              { value: "100000000", label: "₦100 Million" },
              { value: "200000000", label: "₦200 Million" },
              { value: "500000000", label: "₦500 Million" },
            ]}
          />

          <div className="filter-actions">
            <button
              type="button"
              onClick={() =>
                setSearchFilters({
                  location,
                  propertyType,
                  maxPrice,
                })
              }
            >
              Search Properties
            </button>

            <button type="button" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="property-grid">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="no-properties">
            <div className="empty-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </div>

            <span className="empty-tag">NO MATCHES FOUND</span>

            <h3>Nothing Here Just Yet.</h3>

            <p>
              We couldn't find any properties matching your search. Try
              adjusting your filters or explore our full collection.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Properties;
