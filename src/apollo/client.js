import { ApolloClient, InMemoryCache, makeVar, HttpLink } from "@apollo/client";

const stored = JSON.parse(localStorage.getItem("fav") || "[]");

export const favoriteCountriesVar = makeVar(stored);

favoriteCountriesVar.onNextChange((value) => {
  localStorage.setItem("fav", JSON.stringify(value));
});

const httpLink = new HttpLink({
  uri: "https://countries.trevorblades.com/",
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default client;
