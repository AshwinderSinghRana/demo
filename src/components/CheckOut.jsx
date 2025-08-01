import React, { useEffect, useState } from 'react'
import cookie from 'js-cookie'
import axios from 'axios'
import { toast } from 'react-toastify'
import useCarrt from './CartProvider'
import { useNavigate } from 'react-router-dom'

function CheckOut() {

  const [cart, setCart] = useState([])
  const [product, setProduct] = useState([])
  const [order, setOrder] = useState("")
  const { setCount } = useCarrt()


  const tokken = cookie.get("token")
  const getToken = tokken ? JSON.parse(tokken) : null


  const navigate = useNavigate()
  const allCartItem = async () => {
    try {
      const cartItem = await axios.get(`http://localhost:4303/findCart`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(cartItem, "cartItem")
      setCart(cartItem.data.body)
    } catch (error) {
      console.log(error)
    }
  }

  const cartQuantity = cart.reduce((index,e) => {
    
    return index+e?.quantity

  },0)
  console.log(cartQuantity, "cartQuantity")
  const allProducts = async () => {
    try {
      const prooduct = await axios.get(`http://localhost:4303/allProduct`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(prooduct, "prooduct")
      setProduct(prooduct.data.body)

    } catch (error) {
      console.log(error)
    }
  }

  const onHandleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value })
  }
  const onHandleSubmit = async (e) => {
    try {
      e.preventDefault()
      const cartIdd = cart.map((ee) => ee?.productId?._id)
      //  console.log(cartIdd,"cartIdd")

      const producttIdd = product.map((pp) => pp?._id)
      // console.log(producttIdd,"hhhhhhhhhhhhhhhhhhhhhh")

      const filterProductId = producttIdd.filter((ff) => {
        return cartIdd.includes(ff)
      })
      // console.log(filterProductId,"filltererere")
      const systemm = { ...order, products: filterProductId, totalAmount: grandTotal + 2.05,quantity:cartQuantity  }
      console.log(systemm, "systemmm")
      const orderSystemm = await axios.post(`http://localhost:4303/ord/orderCreatee`, systemm, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      console.log(orderSystemm, "orderrSystemm")
      toast.success(orderSystemm.data.message)

      const cartItenDeleteAll = await axios.delete(`http://localhost:4303/cartAllDelete`, {
        headers: {
          Authorization: `Bearer ${getToken.token}`
        }
      })
      setCount(0)
      navigate("/")

    } catch (error) {
      console.log(error)
    }
  }


  useEffect(() => {
    allCartItem()
    allProducts()
  }, [])

  const grandTotal = cart.reduce((initial, aa) => {
    return initial + aa?.productId.price * aa?.quantity
  }, 0)
  return (
    <div>
      <>
        {/* checkout section */}
        <section className="about_section layout_padding">
          <div className="container">
            <div className="heading_container">
              <h2 style={{ textAlign: "center" }}>Checkout</h2>
            </div>

            <div className="row">
              {/* Cart Items */}
              <div className="col-md-12 mb-5">
                <div className="detail-box">
                  <h4 style={{ textAlign: "center" }}>Cart Summary</h4>
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Quantity</th>
                          <th>Price</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {console.log(cart, "cartt")}
                        {cart.map((e) => (
                          <tr>
                            <td>{e?.productId?.title}</td>
                            <td>{e?.quantity}</td>
                            <td>{e?.productId?.price}</td>
                            <td>{e?.productId.price * e?.quantity}</td>
                          </tr>
                        ))}


                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan="3"><strong>Subtotal</strong></td>
                          <td><strong>{grandTotal}</strong></td>
                        </tr>
                        <tr>
                          <td colSpan="3"><strong>Tax (5%)</strong></td>
                          <td><strong>$2.05</strong></td>
                        </tr>
                        <tr>
                          <td colSpan="3"><strong>Total</strong></td>
                          <td><strong>{grandTotal + 2.05}</strong></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>

              {/* Billing Info */}
              <form onChange={onHandleChange} onSubmit={onHandleSubmit}>

                {/* Billing Info */}
                <div className="col-md-6">
                  <div className="detail-box">
                    <h4>Billing Information</h4>

                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" className="form-control" placeholder="John Doe" name="name" />
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" className="form-control" placeholder="email@example.com" name="email" />
                    </div>

                    <div className="form-group">
                      <label>Phone Number</label>
                      <input type="tel" className="form-control" placeholder="+01 234567890" name="phone" />
                    </div>

                    <div className="form-group">
                      <label>Address</label>
                      <textarea className="form-control" rows="3" placeholder="123 Street, City, Country" name="address"></textarea>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="col-md-6">
                  <div className="detail-box">
                    <h4>Payment Information</h4>

                    <div className="form-group">
                      <label>Card Number</label>
                      <input type="text" className="form-control" placeholder="1234 5678 9012 3456" name="cardNumber" />
                    </div>

                    <div className="form-row d-flex justify-content-between">
                      <div className="form-group col-md-6">
                        <label>Expiry Date</label>
                        <input type="text" className="form-control" placeholder="MM/YY" name="expiry" />
                      </div>

                      <div className="form-group col-md-6">
                        <label>CVV</label>
                        <input type="text" className="form-control" placeholder="123" name="cvv" />
                      </div>
                    </div>

                    <button type="submit" className="btn btn-primary mt-3">Place Order</button>
                  </div>
                </div>

              </form>

            </div>
          </div>
        </section>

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
                  <a href="" className="footer-logo">Feane</a>
                  <p>
                    Necessary, making this the first true generator on the Internet.
                    It uses a dictionary of over 200 Latin words, combined with
                  </p>
                  <div className="footer_social">
                    <a href=""><i className="fa fa-facebook" aria-hidden="true" /></a>
                    <a href=""><i className="fa fa-twitter" aria-hidden="true" /></a>
                    <a href=""><i className="fa fa-linkedin" aria-hidden="true" /></a>
                    <a href=""><i className="fa fa-instagram" aria-hidden="true" /></a>
                    <a href=""><i className="fa fa-pinterest" aria-hidden="true" /></a>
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
                <br /><br />
                © <span id="displayYear" /> Distributed By
                <a href="https://themewagon.com/" target="_blank">ThemeWagon</a>
              </p>
            </div>
          </div>
        </footer>
      </>
    </div>

  )
}

export default CheckOut
