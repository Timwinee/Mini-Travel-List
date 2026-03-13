import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./components/App.jsx";
import TravelList from "./components/TravelList.jsx";
import Footer from "./components/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="wrapper-components">
      <App />
      <main className="continer">
        <TravelList />
      </main>
      <Footer />
    </div>
  </StrictMode>,
);
