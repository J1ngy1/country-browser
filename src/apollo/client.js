import { ApolloClient, InMemoryCache, makeVar, HttpLink } from "@apollo/client";

export const favoriteCountriesVar = makeVar([]);

const httpLink = new HttpLink({
  uri: "https://countries.trevorblades.com/",
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default client;
