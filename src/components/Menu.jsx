import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import cookie from 'js-cookie'
import { toast } from 'react-toastify'
import useCarrt from './CartProvider'

function Menu() {

  const [data, setData] = useState([])
  const { setCount } = useCarrt()
  const tokken = cookie.get("token")
  const getToken = tokken ? JSON.parse(tokken) : null

  console.log(getToken,"ggggggggggggeeeeeeeeeeeee")
  const moveAllProductHere = async () => {
    try {
      const allProduct = await axios.get(`http://localhost:4303/allProduct`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(allProduct, "allproduct")
      setData(allProduct.data.body)

    } catch (error) {
      console.log(error)
    }
  }


  const addToCart = async (id) => {
    try {
      const allCart = await axios.get(`http://localhost:4303/findCart`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(allCart, "allCarrtt")

      const existItem = allCart.data.body

      console.log(existItem, "existtt")

      const findExistItem = existItem.find((item) => {
        return item.productId._id === id
      })

      if (findExistItem) {
        const updateItem = await axios.put(`http://localhost:4303/cartUpdatee/${findExistItem._id}`, { quantity: findExistItem.quantity + 1 }, {
          headers: {
            Authorization: `Bearer ${getToken.token}`
          }
        })
        {
          toast.success(updateItem.data.message)
        }
      } else {
        // 
        const toCart = await axios.post(`http://localhost:4303/cartCreate`, { productId: id }, {
          headers: {
            Authorization: `Bearer ${getToken.token}`
          }
        })
        console.log(toCart, "added to Cart")
        if (toCart.data.status === 200) {
          toast.success(toCart.data.message)

        } else {
          toast.error(toCart.data.message)
        }
      }
      console.log(findExistItem, "findExistItem")
      const alCart = await axios.get(`http://localhost:4303/findCart`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(alCart, "allCarrtt")
      setCount(alCart.data.body.length)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    moveAllProductHere()
  }, [])



  return (
    <div>
      <>

        <section className="food_section layout_padding">
          <div className="container">
            <div className="heading_container heading_center">
              <h2>Our Menu</h2>
            </div>

            <div className="filters-content">
              <div className="row grid">
                {data.map((e) => (

                  <div className="col-sm-6 col-lg-4 all pizza">
                    <div className="box">
                      <div>

                        <div className="img-box">
                          <img src={e?.picc} style={{ height: "200px", width: "200px" }} />
                        </div>
                        <div className="detail-box">
                          <h5>{e?.title}</h5>
                          <p>
                            {e?.description}
                          </p>
                          <div className="options">
                            <h6>{e?.price}</h6>

                            <div onClick={(() => { addToCart(e?._id, e?._quantity) })}>
                              <i class="fas fa-shopping-cart"></i>
                            </div>


                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}



              </div>
            </div>

          </div>
        </section>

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

export default Menu
