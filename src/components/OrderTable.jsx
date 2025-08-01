import React, { useEffect, useState } from 'react'
import './UserTable.css'
import axios from 'axios'
import cookie from 'js-cookie'
import Swal from 'sweetalert2'

function OrderTable() {

    const [order, setOrder] = useState([])

    const tooken = cookie.get("token")
    const getToken = tooken ? JSON.parse(tooken) : null

    const orderList = async () => {
        try {
            const list = await axios.get(`http://localhost:4303/ord/orderFindForUser`, {
                headers: { Authorization: `Bearer ${getToken.token}` }
            })
            console.log(list, "lisst")
            setOrder(list.data.body)
        } catch (error) {
            console.log(error)
        }
    }

    const deleteOrder = async (id) => {
        try {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    await axios.delete(`http://localhost:4303/ord/orderDelete/${id}`, {
                        headers: {
                            Authorization: `Bearer ${getToken.token}`
                        }
                    })
                    orderList()
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                }
            });
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        orderList()
    }, [])
    return (
        <>

            <div className="container-xl">
                <div className="table-responsive">
                    <div className="table-wrapper">
                        <div className="table-title">
                            <div className="row">
                                <div className="col">
                                    <h2 className="text-center">Order <strong>  List</strong></h2>
                                </div>
                            </div>
                        </div>

                        <table className="table table-striped table-hover align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">OrderId</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Image</th>
                                    <th scope="col">Quantity</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Actions</th>
                                    {/* <th scope="col">Description</th> */}


                                </tr>
                            </thead>
                            <tbody>

                                {order?.map((e, index) => (


                                    <tr>
                                        {console.log(e, "e")}
                                        <td>{index + 1}</td>
                                        <td>{e?.orderId}</td>

                                        <td>
                                            {e?.products.map((ff) => (
                                                <span>
                                                    {ff?.productId?.title}
                                                    <br />
                                                    <br /></span>
                                            ))}</td>
                                        <td>
                                            {e.products.map((ee) => (

                                                <a href="#" className="d-flex align-items-center text-decoration-none text-dark">
                                                    <span> <img
                                                        src={`http://localhost:4303/Image/ProductImg/${ee?.productId?.image}`}
                                                        className="rounded-circle me-2"
                                                        width="40"
                                                        height="40"
                                                        alt="User Avatar"
                                                    />


                                                        <br />
                                                        <br />  </span>
                                                </a>
                                            ))}

                                        </td>
                                        {/* <td>{e?.p}</td>  */}

                                        <td>
                                            {e?.products?.map((gg) => (
                                                <span>
                                                    {gg?.productId?.quantity}
                                                    <br />
                                                    <br />
                                                </span>
                                            ))}
                                        </td>
                                        <td>{e?.totalAmount}</td>
                                        
                                        <td>
                                            <div className="tooltip-container">
                                                {e?.email}
                                                <div className="tooltip-box">
                                                    Name: {e?.name} <br />
                                                    Address: {e?.address} <br />
                                                    Phone: {e?.phone}
                                                </div>
                                            </div>
                                        </td>


                                        <td>
                                            <div className="d-flex gap-2">
                                                <button className="btn btn-sm btn-outline-primary" title="View">
                                                    <i className="fas fa-eye"></i>
                                                </button>

                                                <button className="btn btn-sm btn-outline-danger" onClick={(() => { deleteOrder(e?._id) })} title="Delete">
                                                    <i className="fas fa-trash-alt"></i>
                                                </button>
                                            </div>
                                        </td>


                                    </tr>

                                ))}

                            </tbody>
                        </table>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <span className="text-muted">
                                Showing <strong>5</strong> out of <strong>25</strong> entries
                            </span>
                            <ul className="pagination mb-0">
                                <li className="page-item disabled">
                                    <a href="#" className="page-link">Previous</a>
                                </li>
                                <li className="page-item"><a href="#" className="page-link">1</a></li>
                                <li className="page-item"><a href="#" className="page-link">2</a></li>
                                <li className="page-item active"><a href="#" className="page-link">3</a></li>
                                <li className="page-item"><a href="#" className="page-link">4</a></li>
                                <li className="page-item"><a href="#" className="page-link">5</a></li>
                                <li className="page-item">
                                    <a href="#" className="page-link">Next</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default OrderTable
