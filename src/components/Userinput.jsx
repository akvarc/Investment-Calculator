import './Userinput.css';


const Userinput = ({ onChange, userinput }) => {
  
  return (
    <section id="user-input">
      <div className="input-group">
      <p>
        <label>INTIAL INVESTMENT</label>
        <input
          type="number"
          value={userinput.initialInvestment}
          required
          onChange={(event) =>
            onChange("initialInvestment", event.target.value)
          }
        />

        <label>ANNUAL INVESTMENT</label>
        <input
          type="number"
          value={userinput.annualInvestment}
          required
          onChange={(event) =>
            onChange("annualInvestment", event.target.value)
          }
        />
      </p>
      <p >
        <label>EXPECTED RETURN</label>
        <input
          type="number"
          value={userinput.expectedReturn}
          required
          onChange={(event) =>
            onChange("expectedReturn", event.target.value)
          }
        />

        <label>DURATION</label>
        <input
          type="number"
          value={userinput.duration}
          required
          onChange={(event) => onChange("duration", event.target.value)}
        />
      </p>
      </div>
    </section>
  );
};

export default Userinput;
