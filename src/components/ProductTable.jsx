import React, { useEffect, useState } from 'react'
import './UserTable.css'
import cookie from "js-cookie"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Swal from 'sweetalert2'


function ProductTable() {
    const [data, setData] = useState([])

    const tokken = cookie.get("token")
    const getToken = tokken ? JSON.parse(tokken) : null

    const navigate = useNavigate()

    const getAllProdducts = async () => {
        try {
            const getItem = await axios.get(`http://localhost:4303/allProduct`, {
                headers: {
                    Authorization: `Bearer ${getToken.token}`
                }
            })
            console.log(getItem, "getItem")
            setData(getItem.data.body)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getAllProdducts()
    }, [])

    const movetoView = (id) => {
        navigate(`/ProductView/${id}`)
    }
    const movetoEdit = (id) => {
        navigate(`/ProductEdit/${id}`)
    }

    const deleteProduct = async (id) => {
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
                    await axios.delete(`http://localhost:4303/productDelete/${id}`, {
                        headers: {
                            Authorization: `Bearer ${getToken.token}`
                        }
                    })
                    getAllProdducts()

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
    return (
        <div>
            <div className="container-xl">
                <div className="table-responsive">
                    <div className="table-wrapper">
                        <div className="table-title">
                            <div className="row">
                                <div className="col">
                                    <h2 className="text-center">Product <strong>Table</strong></h2>
                                </div>
                            </div>
                        </div>

                        <table className="table table-striped table-hover align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Description</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Actions</th>

                                </tr>
                            </thead>
                            <tbody>
                                {data?.map((e, index) => (

                                    <tr>
                                        <td>{index + 1}</td>
                                        <td>
                                            <a href="#" className="d-flex align-items-center text-decoration-none text-dark">
                                                <img
                                                    src={e?.picc}
                                                    className="rounded-circle me-2"
                                                    width="40"
                                                    height="40"
                                                    alt="User Avatar"
                                                />
                                                {e?.title}
                                            </a>
                                        </td>
                                        <td>{e?.description}</td>
                                        <td>{e?.price}</td>

                                        <td>
                                            <div className="d-flex gap-2">
                                                <button className="btn btn-sm btn-outline-primary" onClick={(() => { movetoView(e._id) })} title="View">
                                                    <i className="fas fa-eye"></i>
                                                </button>
                                                <button className="btn btn-sm btn-outline-success" onClick={(() => { movetoEdit(e._id) })} title="Edit">
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button className="btn btn-sm btn-outline-danger" onClick={(() => { deleteProduct(e._id) })} title="Delete">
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
        </div>
    )
}

export default ProductTable
