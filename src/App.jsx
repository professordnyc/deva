import algoliasearch from "algoliasearch";
import { InstantSearch, Chat } from "react-instantsearch";
import "instantsearch.css/themes/satellite.css";

const searchClient = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_API_KEY
);

export default function App() {
  return (
    <InstantSearch searchClient={searchClient}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
        <h1 style={{ textAlign: "center" }}>OpenClaw Chat</h1>
        <Chat agentId={import.meta.env.VITE_ALGOLIA_AGENT_ID} />
      </div>
    </InstantSearch>
  );
}