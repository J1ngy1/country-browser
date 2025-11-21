import { useParams } from "react-router-dom";
import { useQuery, useReactiveVar } from "@apollo/client/react";
import { GET_COUNTRY } from "../graphql/queries/country";
import { favoriteCountriesVar } from "../apollo/client";
import "./CountryDetail.css";

export default function CountryDetail() {
  const { code } = useParams();
  const { data, loading, error } = useQuery(GET_COUNTRY, {
    variables: { code },
  });

  const favorites = useReactiveVar(favoriteCountriesVar);
  const isFavorite = favorites.includes(code);

  const toggleFavorite = () => {
    if (isFavorite) {
      favoriteCountriesVar(favorites.filter((c) => c !== code));
    } else {
      favoriteCountriesVar([...favorites, code]);
    }
  };

  if (loading) return <p>Loading ...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const country = data?.country;

  if (!country) {
    return <p>No country found.</p>;
  }

  return (
    <div>
      <div className="country-detail__header">
        <span className="country-detail__emoji">{country.emoji}</span>
        {country.name}
        <button
          onClick={toggleFavorite}
          className="country-detail__favorite-button"
          aria-label="Toggle favorite"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <hr className="app__divider" />

      <div className="country-detail__info">
        <p className="country-detail__info-item">
          <strong>Capital:</strong> {country.capital || "N/A"}
        </p>
        <p className="country-detail__info-item">
          <strong>Currency:</strong> {country.currency || "N/A"}
        </p>
        <p className="country-detail__info-item">
          <strong>Continent:</strong> {country.continent?.name}
        </p>
        <p className="country-detail__info-item">
          <strong>Phone Code:</strong> +{country.phone}
        </p>
        <p className="country-detail__info-item">
          <strong>Languages:</strong>{" "}
          {country.languages.length
            ? country.languages.map((l) => l.name).join(", ")
            : "N/A"}
        </p>
      </div>
    </div>
  );
}
