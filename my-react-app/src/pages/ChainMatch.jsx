import Button from "../components/Button";
import CardContainer from "../components/CardContainer";
import CenteredContent from "../components/CenteredContent";
import "../styles/ChainMatch.css";
import InfoBlock from "../components/InfoBlock";
import DataGrid from "../components/DataGrid";

const newTireData = [
  { label: "Diameter", value: "772" },
  { label: "Width", value: "215" },
  { label: "Sidewall", value: "183" },
  { label: "Circum.", value: "413" },
  { label: "Revs/km", value: "2423" },
];

const matchedChainData = [
  { label: "Tann", value: "5,0mm" },
  { label: "Krok", value: "6" },
  { label: "Side", value: "5x34" },
  { label: "Ledd", value: "9" },
];

const ChainMatch = ({ onNavigate }) => {
  return (
    <CenteredContent>
      <CardContainer>
        <h2>Ny kjetting</h2>
        <div className="match-container">
          <div className="match-column match-column-left">
            <InfoBlock title="Nytt dekk">
              <p className="highlight-text">215 / 85 R16</p>
            </InfoBlock>
            <DataGrid items={newTireData} />
            <InfoBlock title="Dekktype">
              <p>TypeA</p>
            </InfoBlock>
            <InfoBlock title="Dekkprodusent">
              <p>ProdusentNavn</p>
            </InfoBlock>
          </div>
          <div className="match-column match-column-right">
            <InfoBlock title="Nærmeste match">
              <p className="highlight-text">215 / 85 R16</p>
            </InfoBlock>
            <DataGrid items={newTireData} />
            <InfoBlock title="Kjetting 492050_tittel">
              <DataGrid items={matchedChainData} />
            </InfoBlock>
          </div>
        </div>
        <div
          style={{
            gap: "100px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          <Button
            style={{
              color: "black",
              backgroundColor: "transparent",
              border: " 1px solid black",
            }}
            onClick={() => onNavigate("newChainForm")}
          >
            Tilbake
          </Button>
          <Button
            style={{
              backgroundColor: "black",
              color: "white",
            }}
            onClick={() => onNavigate("chainPreview")}
          >
            Opprett
          </Button>
        </div>
      </CardContainer>
    </CenteredContent>
  );
};
export default ChainMatch;
