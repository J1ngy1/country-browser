import { gql } from "@apollo/client";
import { COUNTRY_BASIC_FIELDS } from "../fragments/countryFragments";

export const GET_COUNTRY = gql`
  ${COUNTRY_BASIC_FIELDS}
  query GetCountry($code: ID!) {
    country(code: $code) {
      ...CountryBasic
      capital
      currency
      phone
      continent {
        name
      }
      languages {
        code
        name
      }
    }
  }
`;
