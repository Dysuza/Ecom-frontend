import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

  // ---------------- States ----------------
  const [product, setProduct] = useState({
    productId: "",
    productName: "",
    price: ""
  });

  const [customer, setCustomer] = useState({
    customerId: "",
    customerName: "",
    email: ""
  });

  const [order, setOrder] = useState({
    orderId: "",
    productId: "",
    customerId: "",
    orderDate: ""
  });

  const [orders, setOrders] = useState([]);

  const BASE_URL = "http://localhost:8080/api/ecommerce";

  // ---------------- Load Orders ----------------
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get(`${BASE_URL}/orders`);
    setOrders(res.data);
  };

  // ---------------- Product ----------------
  const addProduct = async () => {
    await axios.post(`${BASE_URL}/product`, product);
    alert("Product added successfully");
    setProduct({ productId: "", productName: "", price: "" });
  };

  // ---------------- Customer ----------------
  const addCustomer = async () => {
    await axios.post(`${BASE_URL}/customer`, customer);
    alert("Customer added successfully");
    setCustomer({ customerId: "", customerName: "", email: "" });
  };

  // ---------------- Order ----------------
  const placeOrder = async () => {
    await axios.post(`${BASE_URL}/order`, order);
    alert("Order placed successfully");
    setOrder({ orderId: "", productId: "", customerId: "", orderDate: "" });
    fetchOrders();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🛒 E-Commerce Management</h1>

      {/* -------- Product -------- */}
      <h2>Add Product</h2>
      <input placeholder="Product ID" value={product.productId}
        onChange={e => setProduct({ ...product, productId: e.target.value })} />
      <input placeholder="Product Name" value={product.productName}
        onChange={e => setProduct({ ...product, productName: e.target.value })} />
      <input placeholder="Price" value={product.price}
        onChange={e => setProduct({ ...product, price: e.target.value })} />
      <button onClick={addProduct}>Add Product</button>

      <hr />

      {/* -------- Customer -------- */}
      <h2>Add Customer</h2>
      <input placeholder="Customer ID" value={customer.customerId}
        onChange={e => setCustomer({ ...customer, customerId: e.target.value })} />
      <input placeholder="Customer Name" value={customer.customerName}
        onChange={e => setCustomer({ ...customer, customerName: e.target.value })} />
      <input placeholder="Email" value={customer.email}
        onChange={e => setCustomer({ ...customer, email: e.target.value })} />
      <button onClick={addCustomer}>Add Customer</button>

      <hr />

      {/* -------- Order -------- */}
      <h2>Place Order</h2>
      <input placeholder="Order ID" value={order.orderId}
        onChange={e => setOrder({ ...order, orderId: e.target.value })} />
      <input placeholder="Product ID" value={order.productId}
        onChange={e => setOrder({ ...order, productId: e.target.value })} />
      <input placeholder="Customer ID" value={order.customerId}
        onChange={e => setOrder({ ...order, customerId: e.target.value })} />
      <input type="date" value={order.orderDate}
        onChange={e => setOrder({ ...order, orderDate: e.target.value })} />
      <button onClick={placeOrder}>Place Order</button>

      <hr />

      {/* -------- Orders List -------- */}
      <h2>All Orders</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product ID</th>
            <th>Customer ID</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.orderId}>
              <td>{o.orderId}</td>
              <td>{o.productId}</td>
              <td>{o.customerId}</td>
              <td>{o.orderDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
