import { Link } from "react-router-dom";
import { useReactiveVar } from "@apollo/client/react";
import { favoriteCountriesVar } from "../apollo/client";
import "./CountryRow.css";

export default function CountryRow({ country }) {
  const favorites = useReactiveVar(favoriteCountriesVar);
  const isFavorite = favorites.includes(country.code);

  const toggleFavorite = () => {
    if (isFavorite) {
      favoriteCountriesVar(favorites.filter((c) => c !== country.code));
    } else {
      favoriteCountriesVar([...favorites, country.code]);
    }
  };

  return (
    <div className="country-row">
      <button
        onClick={toggleFavorite}
        className="country-row__star-button"
        aria-label="Toggle favorite"
      >
        {isFavorite ? "★" : "☆"}
      </button>

      <span className="country-row__code">{country.code}</span>

      <Link to={`/country/${country.code}`} className="country-row__link">
        {country.name}
      </Link>
    </div>
  );
}
