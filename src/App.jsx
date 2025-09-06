import { TextField, Stack, Button } from '@mui/material'
import './App.css'
import { useState} from 'react'

function App() {

  const [principle,setPrinciple] = useState(0)
  const [interest,setInterest] = useState(0)
  const [rate,setRate] = useState(0)
  const [year,setYear] = useState(0)
  const [invalidPrinciple,setInvalidPrinciple] = useState(false)
  const [invalidRate,setInvalidRate] = useState(false)
  const [invalidYear,setInvalidYear] = useState(false)

  const validateInput = (inputTag) =>{
    const {name,value} = inputTag
    console.log(!!value.match(/^\d*\.?\d+$/))
    if (name === 'principle'){
      if (!! value.match(/^\d*\.?\d+$/)){
        setPrinciple(value)
        if (invalidPrinciple){
          setInvalidPrinciple(false)
        }
      }
      else{
        setInvalidPrinciple(true)
      }
    }
    else if (name === 'rate'){
      if (!! value.match(/^\d*\.?\d+$/)){

        setRate(value)
        if (invalidRate){
          setInvalidRate(false)
        }

      }
      else{
        setInvalidRate(true)
      }
    }
    else if (name === 'year'){
      if (!! value.match(/^\d*\.?\d+$/)){
        setYear(value)
        if (invalidYear){
          setInvalidYear(false)
        }
      }
      else{
        setInvalidYear(true)
      }
    }
    else{
      console.log("Invalid Input")
    }

  }
  const handleCalculate = (e) =>{
    e.preventDefault()
    if (principle && rate && year){
    const interest = (principle * rate * year)/100
    setInterest(interest)
    console.log("Interest is ",interest)
  }
  else{
    alert("Please Fill All The Fields")
  }
}
  const handleReset = () =>{
    setPrinciple(0)
    setRate(0)
    setYear(0)
    setInterest(0)
    setInvalidPrinciple(false)
    setInvalidRate(false)
    setInvalidYear(false)
  }
  return (
   <div style={{width:'100%',minHeight:'100vh'}} className='d-flex justify-content-center align-items-center bg-dark'>
    <div style={{width:'600px'}} className='bg-light rounded p-5'>
      <h3>Simple Calculator</h3>
      <p>Calculate Your Simple Interest Easily</p>
      <div className="bg-warning p-3 rounded text-center text-white">
        <h1>₹ {interest}</h1>
        <p className='fw-bolder'>Total Simple Interest</p>
        
      </div>
      <form className='mt-5'>
          <div className='mb-3'>
            <TextField value={principle || ""} name='principle' className='w-100' onChange={(e) => validateInput(e.target)} id="outlined-principle" label="Principle Amount"  variant="outlined" />
          </div>
          { invalidPrinciple &&
          <div className='mb-3 text-danger'>
            Please Enter A Valid Principle Amount
          </div>}
           <div className='mb-3'>
            <TextField name='rate' value={rate || ""} className='w-100' onChange={(e) => validateInput(e.target)} id="outlined-rate" label="Rate" variant="outlined" />
          </div>
          { invalidRate &&
          <div className='mb-3 text-danger'>
            Please Enter A Valid Rate
          </div>
      }
           <div className='mb-3'>
            <TextField name='year' value={year || ""} className='w-100' id="outlined-year" label="Year" variant="outlined" onChange={(e) => validateInput(e.target)} />
          </div>
          { invalidYear && 
          <div className='mb-3 text-danger'>
            Please Enter A Valid Year
          </div>
}
          <Stack direction="row" spacing={2}>
          <Button onClick={handleCalculate} type='submit' disabled={ invalidPrinciple || invalidRate || invalidYear} variant="contained" className='bg-dark' style={{width:'50%',height:'70px'}}>Calculate</Button>
          <Button onClick={handleReset} variant="outlined"  className='border border-dark text-dark' style={{width:'50%',height:'70px'}}>Reset</Button>
          </Stack>
        </form>
    </div>
   </div>
  )
}

export default App
