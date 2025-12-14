import { useState } from "react";

const Checkout = () => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    alert("✅ Order placed successfully!");
    setForm({ name: "", address: "", phone: "" });
  };

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <button className="btn btn-success">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
