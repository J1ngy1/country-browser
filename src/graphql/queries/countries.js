import { gql } from "@apollo/client";
import { COUNTRY_BASIC_FIELDS } from "../fragments/countryFragments";

export const GET_COUNTRIES_BY_CONTINENT = gql`
  ${COUNTRY_BASIC_FIELDS}
  query GetCountriesByContinent($code: ID!) {
    continent(code: $code) {
      code
      name
      countries {
        ...CountryBasic
      }
    }
  }
`;
