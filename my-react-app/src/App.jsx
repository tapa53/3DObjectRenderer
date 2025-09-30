import React from "react";
import "./styles/App.css";
import TireFitment from "./pages/TireFitment.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = React.useState("tireFitment");

  switch (currentPage) {
    case "tireFitment":
      return <TireFitment />;
    default:
      return <TireFitment />;
  }
};

export default App;
