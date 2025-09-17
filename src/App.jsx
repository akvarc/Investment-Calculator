import Header from "./components/Header"
import Userinput from "./components/Userinput"
import ResultTable from "./components/ResultTable";
import { useState } from "react";

const heading = [
  "INTIAL INVESTMENT","ANNUAL INVESTMENT ",'EXPECTED RETURN','DURATION'
];

function App() {
  
  const [userinput, setUserinput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1000,
    expectedReturn: 10,
    duration: 6,
  });

  const inputisValid = userinput.duration >=1;

  function handleuserinput(Identifier, newValue) {
    setUserinput((prevalue) => 
      {return {
      ...prevalue,
       [Identifier] : +newValue
      };
    });
  }
  return (
    <>
    <Header/>
    <Userinput userinput={userinput} onChange={handleuserinput}/>
    {!inputisValid && <p className="center">Please enter duration greater then zero</p> }
    {inputisValid && ( <ResultTable input={userinput}/> )}
    


  </>)
}

export default App
