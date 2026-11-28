import { useState, useEffect, useRef } from "react";
import "./CustomDropdown.css";

function CustomDropdown({ label, options, placeholder, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleSelect(option) {
    onChange(option.value);
    setIsOpen(false);
  }

  return (
    <div className="filter-group custom-dropdown" ref={dropdownRef}>
      <label>{label}</label>

      <button
        type="button"
        className="dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        {options.find((option) => option.value === value)?.label || placeholder}

        <span className={isOpen ? "arrow open" : "arrow"}></span>
      </button>

      {isOpen && (
        <div className="dropdown-options">
          {options.map((option) => (
            <button
              type="button"
              key={option.value}
              onClick={() => handleSelect(option)}
              className={value === option.value ? "selected" : ""}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomDropdown;
