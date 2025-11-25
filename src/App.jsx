import { useState } from 'react'

import viteLogo from '/vite.svg'
import './App.css'
import Field from './Field.jsx';


export default function App() {
  const [submitted,setSubmitted]=useState(false)

  function handleClick(e){
    e.preventDefault();
    setSubmitted(true)
    
  }
 
  if(submitted){
    return(
  <>
  <div className='borderbox'>
  <span className="box">
  Succesfully signed in ✅
  </span>
      <button onClick={()=>{setSubmitted(false)}}  className="again">Try Another submit?</button>
  </div>
    </>  
    );
  }
  return (
    <>
      <form className="Box-field">
        <div className="tag">Amr's Login Page</div>
        <div className="Box--details">
          <Field labelName="UserName.." id="user" type="text" required={true}  placeholder="Enter Your Full Name ..."/>
          <Field labelName="Email.." id="email" type="text" required={true}  placeholder="xyz@gmail.com"/>
          <Field labelName="Password" id="pass" type="password"  required={true}  placeholder="Enter A Strong  Password"/>
          <Field labelName="ConfirmPassword" id="cpass" type="password"  required={true} placeholder="Enter The Same as Password"/>
        </div>
        <button onClick={handleClick} type="submit" className="Box--button-submit">Submit </button>
      </form>
    </>
  )
}