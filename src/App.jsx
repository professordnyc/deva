import { algoliasearch } from "algoliasearch";
import { InstantSearch, Chat } from "react-instantsearch";
import "instantsearch.css/themes/satellite.css";
import "./App.css";

const searchClient = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_API_KEY
);

export default function App() {
  return (
    <InstantSearch
      searchClient={searchClient}
      indexName="placeholder_index"
    >
      <div className="app-container">

        <h1 className="title">deva</h1>

        <p className="description">
          Wanna try out OpenClaw without wasting time with scattered setup docs?
          deva's got you covered! Ask your burning questions and be on your way
          to setting up your own OpenClaw in no time!
        </p>

        <div className="chat-wrapper">
          <Chat agentId={import.meta.env.VITE_ALGOLIA_AGENT_ID} />
        </div>

       <div className="footer">
  Made with <span className="highlight">Algolia Studio</span> and professord
  for <span className="highlight">DEV</span> Algolia Agent Studio Challenge.
  </div>
      </div>
    </InstantSearch>
  );
}