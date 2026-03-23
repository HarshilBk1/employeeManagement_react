import React, { useState, useEffect } from "react";



function EmployeeForm() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    phone: ""
  });

  const [employees, setEmployees] = useState([]);

  // add in localstorage
  
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("employees"));
    if (data) {
      setEmployees(data);
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      ...formData
    };

    const updatedEmployees = [...employees, newEmployee];

    setEmployees(updatedEmployees);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      phone: ""
    });
  };


  //Delete Feture 
  const handleDelete = (id) => {
  const updated = employees.filter(emp => emp.id !== id);
  setEmployees(updated);
  localStorage.setItem("employees", JSON.stringify(updated));
};

  return (
    <>


      <header>
        <div className="home" >
          <a href="#">Home</a>
        </div>
        <div>
          Employee Management
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        <h3>New Emoloyee</h3>
        <div className="formDetails">

          <div className="left">
            <label>First Name</label>
            <br />
            <br />

            <label>Last Name</label>
            <br />
            <br />

            <label>Email</label>
            <br />
            <br />
            <br />
            <label>Address</label>
            <br />
            <br />
            <label>Phone</label>

          </div>

          <div className="right">
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required/><br /><br />
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} /><br /><br />
            <input type="email" name="email" value={formData.email} onChange={handleChange} /><br /><br />
            <textarea name="address" value={formData.address} onChange={handleChange}></textarea><br />
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
          </div>

        </div>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>

      <br />
      <br />
      <br />
      <br />
      <hr />
      <br />
      <br />
      <br />
      <br />

      <div className="employeeList">

        <div className="secondHeader">
          <span>Manage Employee</span>
          <table >
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.address}</td>
                  <td>{emp.phone}</td>
                  <td>
                    <button>Update</button><br />
                    <button onClick={() => handleDelete(emp.id)}>Delete</button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>

    </>


  );
}

export default EmployeeForm;