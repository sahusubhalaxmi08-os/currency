import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Currency() {
  let [countries, setCountries] = useState([]);
  let [amount, setAmount] = useState(0)
  let [from, setFrom] = useState('')
  let [to, setTo] = useState('')
  let[result, setResult] = useState(null)

  useEffect(()=> {
    let currencies = async () => {
      let res = await axios.get("https://api.frankfurter.dev/v2/currencies");
      console.log(res.data);
      setCountries(res.data);
    };
    currencies();
  }, []);


  const CurrencyExchange = async () =>{
    if(!amount) {
      alert("Enter Amount");
      return;
    }
    try {
      const res = await axios.get(`https://open.er-api.com/v6/latest/${from}`)

      const rate = res.data.rates[to];
      const convertedAmount = (amount * rate).toFixed(2);

      setResult(convertedAmount);
    } catch (err) {
      console.log(err);
    }
  };


  
  return (
    <section>
      <div className='main-top'>
        <input type="number" placeholder='Enter Amount' onChange={(e)=>setAmount(e.target.value.trim())}/>
        <select name="from" id='' onChange={(e) => setFrom(e.target.value)}>
          <option value="">--Select from--</option>
          {countries.map((obj, ind) => {
            return(
              <option value={obj.iso_code} key={ind}>
                {obj.iso_code} - {obj.name}
              </option>
            );
          })}
        </select>
      <select name="to" id="" onChange={(e) => setTo(e.target.value)}>
        <option value="">----select to----</option>
        {countries.map((obj,ind) => {
          return(
            <option key={ind} value={obj.iso_code}>
              {obj.iso_code} - {obj.name}
            </option>
          );
        })}
      </select>
      <button onClick={CurrencyExchange}>CONVERT</button>      
      </div>
      <div style={{display:'grid',placeItems:'center'}}>
        {result && <h2>{amount} {from} == {result} {to}</h2>}
      </div>
    </section>
  );
}

export default Currency
