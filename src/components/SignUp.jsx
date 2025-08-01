import React, { useState } from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import {Link, useNavigate} from 'react-router-dom'

function SignUp() {
    const [data,setData]=useState({
        name:"",
        email:"",
        password:"",
        image:""
    })

    const navigate=useNavigate()
    const onHandleChange=(e)=>{
        const {name,value,files}=e.target
        if(name==="image"){
            setData({...data,[name]:files[0]})
        }else{
          setData({...data,[name]:value})
        }
    }

    const onHandleSubmit=async(e)=>{
      try {
        e.preventDefault()
        const formm=new FormData()
        formm.append("name",data?.name)
        formm.append("email",data?.email)
        formm.append("password",data?.password)
        formm.append("image",data?.image)

        const submit=await axios.post(`http://localhost:4303/rout/signUp`,formm)
        console.log(submit,"submit")
        if(submit.data.status===200){
          toast.success(submit.data.message)
          setData(submit.data.body)
          navigate('/logIn')
        }else{
          toast.error(submit.data.message)
        }
        
      } catch (error) {
        console.log(error)
      }
    }
  return (
   <>
   <div
  style={{
    maxWidth: 500,
    margin: "50px auto",
    padding: 30,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  }}
>
  <h2 style={{ textAlign: "center", marginBottom: 30 }}>Sign Up</h2>
  <form action="#" id="signupForm" onChange={onHandleChange}  onSubmit={onHandleSubmit}>
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Name"
        required=""
        name="name"
      
        style={{
          width: "100%",
          padding: "10px 15px",
          border: "1px solid #ccc",
          borderRadius: 5,
          fontSize: 16
        }}
      />
    </div>
    <div style={{ marginBottom: 20 }}>
      <input
        type="email"
        placeholder="Email"
        required=""
        name="email"
        style={{
          width: "100%",
          padding: "10px 15px",
          border: "1px solid #ccc",
          borderRadius: 5,
          fontSize: 16
        }}
      />
    </div>
    <div style={{ marginBottom: 30 }}>
      <input
        type="password"
        placeholder="Password"
        required=""
        name="password"
        
        style={{
          width: "100%",
          padding: "10px 15px",
          border: "1px solid #ccc",
          borderRadius: 5,
          fontSize: 16
        }}
      />
    </div>
    <div style={{ marginBottom: 30 }}>
      <input
        type="file"
        placeholder="Image"
        required=""
        name="image"
        style={{
          width: "100%",
          padding: "10px 15px",
          border: "1px solid #ccc",
          borderRadius: 5,
          fontSize: 16
        }}
      />
      </div>
    <button
      type="submit"
      style={{
        width: "100%",
        padding: 12,
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: 5,
        fontSize: 16,
        cursor: "pointer"
      }}
    >
      Sign Up
    </button>
    <p>Already Have Account ? <Link to={`/LogIn`}>LogIn</Link> </p>
  </form>
  </div>

   </>
  )
}

export default SignUp
