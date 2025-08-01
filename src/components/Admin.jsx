import React, { useEffect, useState } from 'react';
import './admin.css'; // Use for any custom tweaks
import { Link } from 'react-router-dom';
import axios from 'axios';

function Admin() {

  const [data,setData]=useState([])
  const getDash=async()=>{
    try {
      const dash=await axios.get(`http://localhost:4303/dashCount`)
      console.log(dash,"daasshhhhh")
      setData(dash.data.body)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    getDash()
  },[])
  
  const cards = [
    ['Products', data?.product, 'fa-solid fa-burger', 'primary', '/ProductTable'],
    ['Users', data?.users, 'fa fa-users', 'success', '/UserTable'],
    ['Order', data?.orders, 'fa-share-nodes', 'warning', '/OrderTableForAdmin'],
  ];

  return (
    <div className="d-flex bg-light min-vh-100">
      {/* Sidebar */}

      {/* Main content */}
      <section className="flex-grow-1 p-4">
        {/* Top bar */}

        {/* Overview Cards */}
        <div className="mb-4">
          <h4 className="text-dark">
            <i className="fas fa-tachometer-alt me-2" />Dashboard
          </h4>
          <div className="row g-4 mt-2">
            {cards.map(([label, count, icon, color, link], index) => (
              <div className="col-md-4" key={index}>
                <Link to={link} className="text-decoration-none">
                  <div className="card border-0 shadow-sm bg-white text-center h-100 hover-card">
                    <div className="card-body">
                      <i className={`fas ${icon} text-${color} fs-2 mb-2`} />
                      <p className="text-muted mb-1">{label}</p>
                      <h5 className="fw-bold text-dark">{count}</h5>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Add more sections below if needed */}
      </section>
    </div>
  );
}

export default Admin;
