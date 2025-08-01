import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

function AddNewProduct() {
    const [data,setData]=useState({
        title:"",
        description:"",
        price:"",
        image:""
    })

    const onHandleChange=(e)=>{
        const{name,value,files}=e.target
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
            formm.append("title",data?.title)
            formm.append("description",data?.description)
            formm.append("price",data?.price)
            formm.append("image",data?.image)
            const submitt=await axios.post(`http://localhost:4303/productCreate`,formm)
            console.log(submitt,"submittt")
            if(submitt.data.status===200){
        toast.success(submitt.data.message)
        window.location.reload()
            setData(submitt.data.body)}else{
                toast.error(submitt.data.message)
            }
        } catch (error) {
            console.log(error)
        }
    }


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
  <h2 style={{ textAlign: "center", marginBottom: 30 }}>Add New Product Here</h2>
  <form action="#" id="signupForm" onChange={onHandleChange}  onSubmit={onHandleSubmit}>
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Name Of The New Product"
        required=""
        name="title"
      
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
        placeholder="About The Product"
        required=""
        name="description"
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
        type="text"
        placeholder="Price"
        required=""
        name="price"
        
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
     Add
    </button>
    
  </form>
  </div>
    </div>
  )
}

export default AddNewProduct
