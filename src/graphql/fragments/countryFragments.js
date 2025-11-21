import { gql } from "@apollo/client";

export const COUNTRY_BASIC_FIELDS = gql`
  fragment CountryBasic on Country {
    code
    name
    emoji
  }
`;
