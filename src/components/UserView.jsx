import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import cookie from 'js-cookie'

function UserView() {
    const [data, setData] = useState("")

    const tokeen = cookie.get("token")
    const getToken = tokeen ? JSON.parse(tokeen) : null

    const paramss = useParams().id

    const onHandleSubmit = async () => {
        try {
            const submit = await axios.get(`http://localhost:4303/rout/findByIdd/${paramss}`, {
                headers: {
                    Authorization: `Bearer ${getToken?.token}`
                }
            })

            console.log(submit, "submit")
            setData(submit.data.body)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        onHandleSubmit()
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
                <h2 style={{ textAlign: "center", marginBottom: 30 }}>User View</h2>
                <form action="#" id="signupForm">
                    <div style={{ marginBottom: 20 }}>
                        <input
                            type="text"
                            placeholder="Name"
                            required=""
                            name="name"
                            value={data?.idd?.name}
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
                            value={data?.idd?.email}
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
                        <img src={data?.imag}  style={{
                                width: "100%",
                                padding: "10px 15px",
                                border: "1px solid #ccc",
                                borderRadius: 5,
                                fontSize: 16
                            }}/>
                      
                    </div>

                    <p>Already Have Account ? <Link to={`/`}>Go To Home</Link> </p>
                </form>
            </div>

        </div>
    )
}

export default UserView
