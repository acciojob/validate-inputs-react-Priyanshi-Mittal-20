import React from 'react'
import { useState } from 'react'

const Validation = () => {
  const [name,setName]=useState("")
  const [address,setAddress]=useState("")
  const [email,setEmail]=useState("")
  const [mobile,setMobile]=useState("")
  const [nameErr,setNameErr]=useState("")
  const [emailErr,setEmailErr]=useState("")
  const [addressErr,setAddressErr]=useState("")
  const [mobileErr,setMobileErr]=useState("")
  function validate(e)
  {
    e.preventDefault()
    if (!/^[A-Za-z ]+$/.test(name)) {
      setNameErr("Name should contain only letters");
    } else {
      setNameErr("");
    }

    // Address Validation
    if (!/^[A-Za-z0-9 ]+$/.test(address)) {
      setAddressErr(
        "Address should not contain special characters"
      );
    } else {
      setAddressErr("");
    }

    // Email Validation
    if (!(email.includes("@") && email.includes(".com"))) {
      setEmailErr("Email should contain @ and .com");
    } else {
      setEmailErr("");
    }

    // Mobile Validation
    if (mobile.length > 10) {
      setMobileErr(
        "Mobile number should not be more than 10 characters"
      );
    } else {
      setMobileErr("");
    }
  }
  return (
    <div>
      <form onSubmit={validate}>
      <label htmlFor="name">Name</label>
      <input type="text" id="name" onChange={(e)=>setName(e.target.value)} />
      {
        nameErr && <p className='errorMessage' style={{color:"red"}} >{nameErr}</p>
      }
      <label htmlFor="address">Address</label>
      <input type="text" id="address" onChange={(e)=>setAddress(e.target.value)} />
      {
        addressErr && <p className='errorMessage' style={{color:"red"}}>{addressErr}</p>
      }
      <label htmlFor="email">Email</label>
      <input type="email" id="email" onChange={(e)=>setEmail(e.target.value)} />
      {
        emailErr && <p className='errorMessage' style={{color:"red"}}>{emailErr}</p>
      }
      <label htmlFor="mobile">Mobile</label>
      <input type="text" id="mobile" onChange={(e)=>setMobile(e.target.value)} />
      {
        mobileErr && <p className='errorMessage' style={{color:"red"}}>{mobileErr}</p>
      }
      <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Validation
