import React, { useEffect, useState } from 'react'
import './UserTable.css'
import axios from 'axios'
import cookie from 'js-cookie'
import Swal from 'sweetalert2'

function OrderTableForAdmin() {

    const [order, setOrder] = useState([])

    const tokken = cookie.get("token")
    const getToken = tokken ? JSON.parse(tokken) : null
    console.log(getToken, "uhffdshlsj")
    const orderAdmin = async () => {
        try {
            const adminn = await axios.get(`http://localhost:4303/ord/orderFindForAdmin`, {
                headers: {
                    Authorization: `Bearer ${getToken.token}`
                }
            })
            console.log(adminn, "adminnn")
            setOrder(adminn.data.body)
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
                    orderAdmin()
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
        orderAdmin()
    }, [])
    return (
        <>

            <div className="container-xl">
                <div className="table-responsive">
                    <div className="table-wrapper">
                        <div className="table-title">
                            <div className="row">
                                <div className="col">
                                    <h2 className="text-center">OrderTable <strong>Admin</strong></h2>
                                </div>
                            </div>
                        </div>

                        <table className="table table-striped table-hover align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">OrderId</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Orders</th>
                                    <th scope="col">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order?.map((e, index) => (

                                    <tr>
                                        {console.log(e, "eee")}
                                        <td>{index + 1}</td>
                                        <td>
                                            {/* <a href="#" className="d-flex align-items-center text-decoration-none text-dark">
                                                <img
                                                    src={e?.imagee}
                                                    className="rounded-circle me-2"
                                                    width="40"
                                                    height="40"
                                                    alt="User Avatar"
                                                /> */}
                                            {e?.name}
                                            {/* </a> */}
                                        </td>
                                        <td>{e?.orderId}</td>
                                        <td>{e?.email}</td>

                                        <td>
                                            <div className="tooltip-container">
                                                {e?.products.map((bb) => (
                                                    <span>{console.log(bb?.productId, "bbbb")} {bb?.productId?.title}
                                                        <div className="tooltip-box">
                                                            Quantity: {e?.quantity} <br />
                                                            Price: {bb?.productId?.price} <br />
                                                            Total Amount: {e?.totalAmount} <br />

                                                        </div>
                                                        <br /></span>))}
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

export default OrderTableForAdmin
