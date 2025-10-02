import React from "react";
import "./styles/App.css";
import NewChainForm from "./pages/NewChainForm.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = React.useState("newChainForm");

  switch (currentPage) {
    case "newChainForm":
      return <NewChainForm />;
    default:
      return <NewChainForm />;
  }
};

export default App;
