import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import ContinentList from "./pages/ContinentList";
import CountryList from "./pages/CountryList";
import CountryDetail from "./pages/CountryDetail";

function App() {
  return (
    <>
      <header className="toolbar">
        <button
          className="toolbar__btn"
          onClick={() => (window.location.href = "/")}
        >
          Home
        </button>

        <button className="toolbar__btn" onClick={() => window.history.back()}>
          ←
        </button>
      </header>

      <div className="app">
        <main>
          <Routes>
            <Route path="/" element={<ContinentList />} />
            <Route path="/continent/:code" element={<CountryList />} />
            <Route path="/country/:code" element={<CountryDetail />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
