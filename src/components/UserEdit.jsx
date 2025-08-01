import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import cookie from 'js-cookie'
import axios from 'axios'
import {toast} from 'react-toastify'


function UserEdit() {

    const [data, setData] = useState({
        name:"",
        email:"",
        image:""
    })

    const navigate=useNavigate()

    const onHandleChange=(e)=>{
        const{name,value,files}=e.target
        if(name==='image'){
            setData({...data,[name]:files[0]})
        }else{
            setData({...data,[name]:value})
        }
    }
     
    const paramss = useParams().id

    const tokken = cookie.get("token")
    const getToken = tokken ? JSON.parse(tokken) : null
    // console.log(getToken,"ggggggggggggggggggggggggggggggggggg")

    const getId=async()=>{
        try {
            const gett=await axios.get(`http://localhost:4303/rout/findByIdd/${paramss}`,{
                headers:{
                    Authorization:`Bearer ${getToken.token}`
                }
            })
            console.log(gett,"gett")
            setData(gett.data.body.idd)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
           getId()
    },[])


    const userUpdate = async (e) => {
        try {
            e.preventDefault()
            const formm=new FormData()
            formm.append("name",data?.name)
            formm.append("email",data?.email)
            formm.append("image",data?.image)
            const updatte=await axios.put(`http://localhost:4303/rout/updateId/${paramss}`,formm,{
                headers:{
                    Authorization:`Bearer ${getToken.token}`
                }
            })
            console.log(updatte,"updatte")
            if(updatte.data.status===200){
                toast.success(updatte.data.message)
                navigate('/UserTable')
            }else{
                toast.error(updatte.data.message)
            }
            // setData(updatte.data.body.idd)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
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
                    <h2 style={{ textAlign: "center", marginBottom: 30 }}>User View</h2>
                    <form action="#" id="signupForm" onChange={ onHandleChange} onSubmit={userUpdate}>
                        <div style={{ marginBottom: 20 }}>
                            <input
                                type="text"
                                placeholder="Name"
                                required=""
                                name="name"
                                 value={data?.name}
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
                                  value={data?.email}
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
                                type="file"
                               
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
                            Update
                        </button>

                    </form>
                </div>

            </div>
        </div>
    )
}

export default UserEdit
