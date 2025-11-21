import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_COUNTRIES_BY_CONTINENT } from "../graphql/queries/countries";
import CountryRow from "../components/CountryRow";
import "./CountryList.css";

export default function CountryList() {
  const { code } = useParams();
  const { data, loading, error } = useQuery(GET_COUNTRIES_BY_CONTINENT, {
    variables: { code },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const continent = data?.continent;

  if (!continent) {
    return <p>No continent found.</p>;
  }

  return (
    <div>
      <h2>{continent.name}</h2>
      <hr className="app__divider" />
      <div className="country-list">
        {continent.countries.map((country) => (
          <CountryRow key={country.code} country={country} />
        ))}
      </div>
    </div>
  );
}
