// import { useState } from "react";

import { useState } from "react";

export default function TravelItem({
  name,
  country,
  date,
  description,
  onSelected,
  isSelected,
  onDelete,
}) {
  const [statusses, setStatusses] = useState("");

  const statusBgColor = (status) => {
    switch (status) {
      case "Wishlist":
        return "badge-wishlist";
      case "Planned":
        return "badge-planned";
      case "Visited":
        return "badge-visited";
      default :
      return null
    }
  };

  // console.log(isSelected)
  return (
    <div>
      <div className="destination">
        <div className="destination-top">
          <div className="destination-info">
            <input type="checkbox" onChange={onSelected} checked={isSelected} />

            <div>
              <h3 className="destination-name">{name}</h3>
              <p className="destination-country">{country}</p>
              <p className="destination-date">{date}</p>
            </div>
          </div>

          <button className="delete-btn" onClick={onDelete}>
            ×
          </button>
        </div>

        <p className="destination-description">{description}</p>

        <div className="destination-bottom">
          <span className={`badge ${statusBgColor(statusses)}`}>
            {statusses.length === 0 ? "Wishlist" : statusses}
          </span>

          <select
            className="status-select"
            onChange={(e) => setStatusses(e.target.value)}
          >
            <option>Wishlist</option>
            <option>Planned</option>
            <option>Visited</option>
          </select>
        </div>
      </div>
    </div>
  );
}
