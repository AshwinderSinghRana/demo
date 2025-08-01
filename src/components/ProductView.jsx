import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import cookie from 'js-cookie'
import axios from 'axios'

function ProductView() {

  const [data,setData]=useState("")

  const parmm=useParams().id

  const tokken=cookie.get("token")
  const getToken=tokken?JSON.parse(tokken):null
  

  const productView=async()=>{
    try {
      const vieww=await axios.get(`http://localhost:4303/proFindById/${parmm}`,{
        headers:{
          Authorization:`Bearer ${getToken.token}`
        }
      })
      console.log(vieww,"viewww")
      setData(vieww.data.body)
    } catch (error) {
      console.log(error)
    }
  }


  useEffect(()=>{
   productView()
  },[])

  return (
    <div>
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
  <form action="#" id="signupForm">
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Name Of The Product"
        required=""
        name="title"
        value={data?.productId?.title}
      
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
        type="text"
        placeholder="About the Product"
        required=""
        name="description"
        value={data?.productId?.description}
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
        type="text"
        placeholder="Price"
        required=""
        name="price"
        value={data?.productId?.price}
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
      <img src={data?.iimage}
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
        border: "none",
        borderRadius: 5,
        fontSize: 16,
        cursor: "pointer"
      }}
    >
      <Link to="/ProductTable">  To Go Back</Link>
   
    </button>
    
  </form>
  </div>
    </div>
  )
}

export default ProductView
