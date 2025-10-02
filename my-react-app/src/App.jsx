import React from "react";
import "./styles/App.css";
import NewChainForm from "./pages/NewChainForm.jsx";
import ChainMatch from "./pages/ChainMatch.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = React.useState("newChainForm");

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  switch (currentPage) {
    case "newChainForm":
      return <NewChainForm onNavigate={handleNavigate} />;
    case "chainMatch":
      return <ChainMatch />;
    default:
      return <NewChainForm />;
  }
};

export default App;
