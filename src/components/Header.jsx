import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useCarrt from './CartProvider'
import axios from 'axios'
import cookie from 'js-cookie'

function Header() {


  const { count,setCount } = useCarrt()
  console.log(count, "counttt")
  const tokken = cookie.get("token")
  const getToken = tokken ? JSON.parse(tokken) : null
//  console.log(getToken,"Headere")
  const navigate = useNavigate()
  const logOut = () => {
    navigate('/SignUp')
    cookie.remove("token")
  }
  const allCartItem = async () => {
    try {
      const cartItem = await axios.get(`http://localhost:4303/findCart`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(cartItem, "artitemmm")
         setCount(cartItem.data.body.length)
    } catch (error) {
      console.log(error)
    }
  }


  useEffect(() => {
    allCartItem()
  }, [])
  return (
    <div className='sub_page'>
      <div className="hero_area">
        <div className="bg-box">
          <img src="images/hero-bg.jpg" alt="" />
        </div>
        header section strats
        <header className="header_section" >
          <div className="container">
            <nav className="navbar navbar-expand-lg custom_nav-container ">
              <a className="navbar-brand" href="index.html">
                <span>Feane</span>
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className=""> </span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav  mx-auto ">
                  <li className="nav-item active">
                    <Link to="/" className="nav-link" href="index.html">
                      Home <span className="sr-only"></span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/Menu" className="nav-link" href="index.html">Menu</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/About" className="nav-link" href="index.html">
                      About
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/Booktable" className="nav-link" href="index.html">
                      Book Table
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/Admin" className="nav-link" href="index.html">
                      Admin
                    </Link>
                  </li>
                </ul>
                <div className="user_option">
                  {getToken ?
                  <>
                    <button className="order_online" onClick={logOut}>
                      LogOut
                    </button>
                  
                     <Link to="/Cart" className="cart_link" style={{ position: "relative", display: "inline-block" }}>
                    <svg
                      version="1.1"
                      id="Capa_1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      x="0px"
                      y="0px"
                      viewBox="0 0 456.029 456.029"
                      style={{ width: "30px", height: "30px" }}
                      xmlSpace="preserve"
                    >
                      <g>
                        <g>
                          <path
                            d="M345.6,338.862c-29.184,0-53.248,23.552-53.248,53.248c0,29.184,23.552,53.248,53.248,53.248
          c29.184,0,53.248-23.552,53.248-53.248C398.336,362.926,374.784,338.862,345.6,338.862z"
                          />
                        </g>
                      </g>
                      <g>
                        <g>
                          <path
                            d="M439.296,84.91c-1.024,0-2.56-0.512-4.096-0.512H112.64l-5.12-34.304C104.448,27.566,84.992,10.67,61.952,10.67H20.48
          C9.216,10.67,0,19.886,0,31.15c0,11.264,9.216,20.48,20.48,20.48h41.472c2.56,0,4.608,2.048,5.12,4.608l31.744,216.064
          c4.096,27.136,27.648,47.616,55.296,47.616h212.992c26.624,0,49.664-18.944,55.296-45.056l33.28-166.4
          C457.728,97.71,450.56,86.958,439.296,84.91z"
                          />
                        </g>
                      </g>
                      <g>
                        <g>
                          <path
                            d="M215.04,389.55c-1.024-28.16-24.576-50.688-52.736-50.688c-29.696,1.536-52.224,26.112-51.2,55.296
          c1.024,28.16,24.064,50.688,52.224,50.688h1.024C193.536,443.31,216.576,418.734,215.04,389.55z"
                          />
                        </g>
                      </g>
                    </svg>

                    {/* Hardcoded count number here */}
                    <span
                      style={{
                        position: "absolute",
                        top: "-6px",
                        right: "-6px",
                        backgroundColor: "red",
                        color: "white",
                        borderRadius: "50%",
                        width: "18px",
                        height: "18px",
                        fontSize: "12px",
                        fontWeight: "bold",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                     {count?count:0}
                    </span>
                  </Link></> :
            
                  <Link to='/SignUp' className="user_link" >
                    <i className="fa fa-user" aria-hidden="true" />
                  </Link>
                 
                  }

                  <form className="form-inline">
                    <button
                      className="btn  my-2 my-sm-0 nav_search-btn"
                      type="submit"
                    >
                      <i className="fa fa-search" aria-hidden="true" />
                    </button>
                  </form>
                  <a href="" className="order_online">
                    Order Online
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </header>
        {/* end header section */}
      </div>

    </div>
  )
}

export default Header
