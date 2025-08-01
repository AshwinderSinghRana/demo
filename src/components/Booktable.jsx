import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import cookie from 'js-cookie'

function Booktable() {
  const[data,setData]=useState("")

  const onHandleChange=(e)=>{
   setData({...data,[e.target.name]:e.target.value})
  }

  const tokken=cookie.get("token")
  const getToken=tokken?JSON.parse(tokken):null

  const onHandleSubmit=async(e)=>{
    try {
      e.preventDefault()
      const submit=await axios.post(`http://localhost:4303/book/tableCreate`,data,{
         headers:{
          Authorization:`Bearer ${getToken.token}`
         }
      })
      console.log(submit,"submitt")
      setData(submit.data.body)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <>

  {/* book section */}
  <section className="book_section layout_padding">
    <div className="container">
      <div className="heading_container">
        <h2>Book A Table</h2>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="form_container">
            <form action="" onChange={onHandleChange} onSubmit={onHandleSubmit}>
              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  name="name"
                />
              </div>
              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone Number"
                  name="phone"
                />
              </div>
              <div>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                   name="email"
                />
              </div>
              <div>
                <select name="person" className="form-control nice-select wide">
                  <option value="" disabled="" selected="">
                    How many persons?
                  </option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6-10">6-10</option>
                  <option value="10-20">10-20</option>
                  <option value="20-40">20-40</option>
                  <option value="50-100">50-100</option>
                </select>
              </div>
              <div>
                <input type="date" className="form-control" name='date'/>
              </div>
               <div>
                  <select name="time" className="form-control nice-select wide">
                  <option value="" disabled="" selected="">
                   Available time-slots for this day
                  </option>
                  <option value="10-11">10-11 am</option>
                  <option value="11-12">11 am -12 pm</option>
                  <option value="12-1">12-1 pm</option>
                  <option value="1-2">1-2 pm</option>
                  <option value="2-3">2-3 pm</option>
                  <option value="3-4">3-4 pm</option>
                  <option value="4-5">4-5 pm</option>
                  <option value="5-6">5-6 pm</option>
                  <option value="6-7">6-7 pm</option>
                  <option value="7-8">7-8 pm</option>
                  <option value="8-9">8-9 pm</option>
                  <option value="9-10">9-10 pm</option>
                  <option value="10-11">10-11 pm</option>
                  <option value="11-12">11 pm -12 am</option>
                 
                </select>
              </div>
              <div className="btn_box">
                <button>Book Now</button>
              </div>
            </form>
          </div>
        </div>
        <div className="col-md-6">
          <div className="map_container ">
            <div id="googleMap" />
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* end book section */}
  {/* footer section */}
  <footer className="footer_section">
    <div className="container">
      <div className="row">
        <div className="col-md-4 footer-col">
          <div className="footer_contact">
            <h4>Contact Us</h4>
            <div className="contact_link_box">
              <a href="">
                <i className="fa fa-map-marker" aria-hidden="true" />
                <span>Location</span>
              </a>
              <a href="">
                <i className="fa fa-phone" aria-hidden="true" />
                <span>Call +01 1234567890</span>
              </a>
              <a href="">
                <i className="fa fa-envelope" aria-hidden="true" />
                <span>demo@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-4 footer-col">
          <div className="footer_detail">
            <a href="" className="footer-logo">
              Feane
            </a>
            <p>
              Necessary, making this the first true generator on the Internet.
              It uses a dictionary of over 200 Latin words, combined with
            </p>
            <div className="footer_social">
              <a href="">
                <i className="fa fa-facebook" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-twitter" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-linkedin" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-instagram" aria-hidden="true" />
              </a>
              <a href="">
                <i className="fa fa-pinterest" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-4 footer-col">
          <h4>Opening Hours</h4>
          <p>Everyday</p>
          <p>10.00 Am -10.00 Pm</p>
        </div>
      </div>
      <div className="footer-info">
        <p>
          © <span id="displayYear" /> All Rights Reserved By
          <a href="https://html.design/">Free Html Templates</a>
          <br />
          <br />
          © <span id="displayYear" /> Distributed By
          <a href="https://themewagon.com/" target="_blank">
            ThemeWagon
          </a>
        </p>
      </div>
    </div>
  </footer>
</>

    </div>
  )
}

export default Booktable
