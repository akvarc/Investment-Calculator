import React from 'react'
import "./ResultTable.css"
import { calculateInvestmentResults , formatter} from "../util/investment";

const ResultTable = ({input}) => {
  const result=calculateInvestmentResults(input);
  const initialInvestment = result[0].valueEndOfYear - 
  result[0].interest - 
  result[0].annualInvestment;
  return (
    <table id='result'>
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Intrest (Year)</th>
          <th>Total Intrest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {result.map(yeardata =>{
         const totalInterest=
         yeardata.valueEndOfYear - yeardata.annualInvestment * yeardata.year - initialInvestment;
         const totalAmountInvested = yeardata.valueEndOfYear- totalInterest

          return (<tr key={yeardata.year}>
          <td>{yeardata.year}</td>
          <td>{formatter.format(yeardata.valueEndOfYear)}</td>
          <td>{formatter.format(yeardata.interest)}</td>
          <td>{formatter.format(totalInterest)}</td>
          <td>{formatter.format(totalAmountInvested)}</td></tr>
        );})}
      </tbody>
    </table>
  )
}

export default ResultTable