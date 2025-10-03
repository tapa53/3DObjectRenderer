import React from "react";
import "./styles/App.css";
import NewChainForm from "./pages/NewChainForm.jsx";
import ChainMatch from "./pages/ChainMatch.jsx";
import ChainPreview from "./pages/ChainPreview.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = React.useState("newChainForm");

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  switch (currentPage) {
    case "newChainForm":
      return <NewChainForm onNavigate={handleNavigate} />;
    case "chainMatch":
      return <ChainMatch onNavigate={handleNavigate} />;
    case "chainPreview":
      return <ChainPreview />;
    default:
      return <NewChainForm />;
  }
};

export default App;
