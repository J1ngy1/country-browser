import { Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_CONTINENTS } from "../graphql/queries/continents";
import "./ContinentList.css";

export default function ContinentList() {
  const { data, loading, error } = useQuery(GET_CONTINENTS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Continents</h2>
      <ul className="continent-list">
        {data.continents.map((c) => (
          <li key={c.code} className="continent-list__item">
            <Link to={`/continent/${c.code}`} className="continent-list__link">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
