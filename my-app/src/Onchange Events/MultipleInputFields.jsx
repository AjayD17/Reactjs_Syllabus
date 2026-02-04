import React, { useState } from "react";

function FormExample() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  return (
    <div>
      <h3>User Form</h3>
      <input
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
      />
      <input
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
      />
      <p>
        Full Name: {formData.firstName} {formData.lastName}
      </p>
    </div>
  );
}

export default FormExample;
