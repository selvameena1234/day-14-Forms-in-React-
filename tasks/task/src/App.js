import React, { useState, useEffect, useRef } from "react";

function FormsDay14() {
  // Basic + Multiple Inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Textarea
  const [message, setMessage] = useState("");

  // Dropdown
  const [country, setCountry] = useState("");

  // Checkbox
  const [isChecked, setIsChecked] = useState(false);

  // Radio
  const [gender, setGender] = useState("");

  // Validation
  const [error, setError] = useState("");

  // Dynamic Fields
  const [fields, setFields] = useState([""]);

  // useRef for focus
  const inputRef = useRef();

  // useEffect (Auto Focus)
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Add dynamic field
  const addField = () => {
    setFields([...fields, ""]);
  };

  // Handle dynamic change
  const handleFieldChange = (index, value) => {
    const updated = [...fields];
    updated[index] = value;
    setFields(updated);
  };

  // Reset form
  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setCountry("");
    setIsChecked(false);
    setGender("");
    setFields([""]);
    setError("");
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent reload

    if (!name || !email) {
      setError("Name and Email are required!");
      return;
    }

    setError("");

    alert(`
      Name: ${name}
      Email: ${email}
      Message: ${message}
      Country: ${country}
      Checkbox: ${isChecked}
      Gender: ${gender}
      Dynamic Fields: ${fields.join(", ")}
    `);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Forms - Day 14</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        {/* Email */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        {/* Textarea */}
        <textarea
          placeholder="Enter Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <br /><br />

        {/* Dropdown */}
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>
        <br /><br />

        {/* Checkbox */}
        <label>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />
          Accept Terms
        </label>
        <br /><br />

        {/* Radio Buttons */}
        <label>
          <input
            type="radio"
            value="Male"
            checked={gender === "Male"}
            onChange={(e) => setGender(e.target.value)}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            value="Female"
            checked={gender === "Female"}
            onChange={(e) => setGender(e.target.value)}
          />
          Female
        </label>
        <br /><br />

        {/* Dynamic Fields */}
        <h4>Dynamic Fields</h4>
        {fields.map((field, index) => (
          <input
            key={index}
            type="text"
            value={field}
            placeholder={`Field ${index + 1}`}
            onChange={(e) => handleFieldChange(index, e.target.value)}
          />
        ))}

        <br />
        <button type="button" onClick={addField}>
          Add Field
        </button>

        <br /><br />

        {/* Validation Error */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Submit */}
        <button type="submit">Submit</button>

        {/* Reset */}
        <button type="button" onClick={resetForm}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default FormsDay14;