import React, { useState, useEffect } from 'react';
import './Order.css';
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";

const Order = ({ url }) => { // Destructure url from props
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      console.log("Fetching orders from:", url + "/api/order/list");
      const response = await axios.get(url + "/api/order/list");
      if (response.data.success) {
        setOrders(response.data.data);
        console.log(response.data.data);
      } else {
        toast.error("ERROR fetching orders");
      }
    } catch (error) {
      toast.error("Network error");
      console.error(error);
    }
  };

  const statusHandler = async (event,orderId)=>{
    //console.log(event,orderId);
    const response = await axios.post(url+"/api/order/status",{
      orderId,
      status:event.target.value
    })
    if(response.data.success){
      await fetchAllOrders();
    }

  }

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order, index) => {
          return (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon} alt="parcel icon" />
              <div>
                <p className='order-item-food'>
                  {order.items.map((item, idx) => {
                    if (idx === order.items.length - 1) {
                      return item.name + " x " + item.quantity;
                    } else {
                      return item.name + " x " + item.quantity + ", ";
                    }
                  })}
                </p>
                <p className="order-item-name">{order.address.firstName + " " + order.address.lastName}</p>
                <p className="order-item-address">
                  <span>{order.address.street + ", "}</span><br/>
                  <span>{order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode}</span><br/>
                  <span>{order.address.phone}</span>
                </p>
              </div>
              <p>Items:{order.items.length}</p>
              <p>${order.amount}</p>
              <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} >
                <option value="Food Processing">Food Processing</option>
                <option value="Out For Dellivery">Out For Dellivery</option>
                <option value="Delivery">Delivery</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Order;
