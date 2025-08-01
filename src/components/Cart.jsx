import React, { useEffect, useState } from 'react';
import './cart.css';
import cookie from 'js-cookie'
import axios from 'axios';
import useCarrt from './CartProvider';
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const [data, setData] = useState([])
 console.log("cbfdf")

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
      setData(cartItem.data.body)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    allCartItem()
  }, [])

  const deCount = async (id, quant) => {
    try {
      if (quant === 1) {
        return 1
      } else {
        const countt = await axios.put(`http://localhost:4303/cartUpdatee/${id}`,
          { quantity: quant - 1 },
          {
            headers: {
              Authorization: `Bearer ${getToken.token}`
            }

          })
        console.log(countt, "counntt")
        allCartItem()
      }

    } catch (error) {
      console.log(error)
    }
  }


  const inCount = async (id, quant) => {
    try {
      const countt = await axios.put(`http://localhost:4303/cartUpdatee/${id}`,
        { quantity: quant + 1 },
        {
          headers: {
            Authorization: `Bearer ${getToken.token}`
          }

        })
      console.log(countt, "countt")
      allCartItem()
    } catch (error) {
      console.log(error)
    }
  }

  const grandTotal = data.reduce((initial, e) => {


    return initial + (e?.productId?.price * e?.quantity)
  }, 0)

  //  console.log(grandTotal,"dfhduhgioauoid")


  const deleteCartt = async (id) => {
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
          await axios.delete(`http://localhost:4303/cartDelete/${id}`, {
            headers: {
              Authorization: `Bearer ${getToken.token}`
            }
          })
          allCartItem()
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
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {data?.length ===0? <div>No Items Added In The Cart Yet</div> :
        <>
          <div className="cart-header">
            <div className="col image-col">Delete</div>
            <div className="col image-col">Image</div>
            <div className="col title-col">Title</div>
            <div className="col quantity-col">Quantity</div>
            <div className="col price-col">Price Per Item</div>
            <div className="col total-col">Total</div>
          </div>

          {/* Product #1 */}

          {data.map((e) => (

            <div className="cart-item">
              <div className="col image-col" onClick={(() => { deleteCartt(e?._id) })}>
                <i class="fa-solid fa-trash"></i>
              </div>
              <div className="col image-col">
                <img src={e?.picc} />
              </div>
              <div className="col title-col">
                <div>{e?.productId?.title}</div>

              </div>
              <div className="col quantity-col">
                <button onClick={(() => { deCount(e?._id, e?.quantity) })}>-</button>
                {e?.quantity}
                <button onClick={(() => { inCount(e?._id, e?.quantity) })}>+</button>
              </div>
              <div className="col price-col">{e?.productId?.price}</div>
              <div className="col total-col">{e?.productId?.price * e?.quantity}</div>
            </div>
          ))}



          {/* Cart Total */}
          <div className="cart-total">
            <strong>Total: {grandTotal}</strong>
          </div>
          <button onClick={(() => navigate('/CheckOut'))}>Proceed To CheckOut</button>
        </>

      }

    </div>
  );
}

export default Cart;
