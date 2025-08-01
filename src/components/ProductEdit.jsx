import React, { useEffect, useState } from 'react'
import cookie from 'js-cookie'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function ProductEdit() {
  const [data, setData] = useState({
    title: "",
    description: "",
    price: "",
    image: ""
  })

  const [prevImag,setPreveImag]=useState("")
  const tokken = cookie.get("token")
  const getToken = tokken ? JSON.parse(tokken) : null

  const parmm = useParams().id

  const onHandleChange = (e) => {
    const { name, value, files } = e.target
    if (name === "image") {
      setData({ ...data, [name]: files[0] })
      setPreveImag(URL.createObjectURL(files[0]))
    }
    else {
      setData({ ...data, [name]: value })
    }

  }

  const getProduct = async () => {
    try {

      const prroductt = await axios.get(`http://localhost:4303/proFindById/${parmm}`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(prroductt, "product is here by id")
      setData(prroductt.data.body.productId)

    } catch (error) {
      console.log(error)
    }
  }


  const onHandleSubmit = async (e) => {
    try {
      e.preventDefault()
      const formm=new FormData()
      formm.append("title",data?.title)
      formm.append("description",data?.description)
      formm.append("price",data?.price)
      formm.append("image",data?.image)
      const submitt = await axios.put(`http://localhost:4303/productUpdate/${parmm}`,formm, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(submitt, "submiitt")

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getProduct()
  }, [])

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
        <h2 style={{ textAlign: "center", marginBottom: 30 }}>Update</h2>
        <form action="#" id="signupForm" onChange={onHandleChange} onSubmit={onHandleSubmit}>
          <div style={{ marginBottom: 20 }}>
            <input
              type="text"
              placeholder="Name Of The Product"
              required=""
              name="title"
              value={data?.title}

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
              value={data?.description}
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
              value={data?.price}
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
            <img
            
             src={prevImag?prevImag:`http://localhost:4303/Image/productImg/${data?.image}`}
              style={{
                width: "100%",
                padding: "10px 15px",
                border: "1px solid #ccc",
                borderRadius: 5,
                fontSize: 16
              }}
           /><label>Prev Img</label>
            
          </div>
           <div style={{ marginBottom: 30 }}>
            <input
            type='file'
            name='image'
            required=""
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
            Update

          </button>

        </form>
      </div>
    </div>
  )
}

export default ProductEdit
