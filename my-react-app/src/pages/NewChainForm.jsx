import Input from "../components/Input";
import "../styles/NewChainForm.css";
import Button from "../components/Button";
import CardContainer from "../components/CardContainer";
import CenteredContent from "../components/CenteredContent";

const NewChainForm = ({ onNavigate }) => {
  const flexInputStyle = {
    flex: 1,
    minWidth: 0,
    maxWidth: "100px",
  };

  return (
    <CenteredContent>
      <CardContainer style={{ gridAutoColumns: "11fr" }}>
        <h2>Ny kjetting</h2>
        <label>Velg dekk:</label>
        <select
          style={{
            minHeight: "35px",
            borderRadius: "8px",
            border: "1px solid #000000",
          }}
        >
          <option value="option1">Option 1</option>
          <option value="option2">Option 2</option>
          <option value="option3">Option 3</option>
        </select>

        <p style={{ justifySelf: "center" }}>Eller</p>

        <label>Skriv inn dimensjonene</label>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "10px",
            width: "100%",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <Input style={flexInputStyle} name="myInput" placeholder="215" />
          <p style={{ fontSize: "30px", fontWeight: "bold", margin: 0 }}>/</p>
          <Input style={flexInputStyle} name="myInput" placeholder="85" />
          <p style={{ fontSize: "20px", fontWeight: "bold", margin: 0 }}>R</p>
          <Input style={flexInputStyle} name="myInput" placeholder="16" />
        </div>

        <label>Dekktype</label>
        <Input name="myInput" style={{ width: "100%", marginBottom: "15px" }} />

        <label>Dekkprodusent</label>
        <Input name="myInput" style={{ width: "100%", marginBottom: "15px" }} />

        <Button
          style={{ backgroundColor: "black", color: "white" }}
          onClick={() => onNavigate("chainMatch")}
        >
          Finn nærmeste oppskrift
        </Button>
      </CardContainer>
    </CenteredContent>
  );
};

export default NewChainForm;
