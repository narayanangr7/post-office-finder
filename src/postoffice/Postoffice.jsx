import React, { useState } from "react";
import MarkAsUnreadIcon from '@mui/icons-material/MarkAsUnread';
import "./Postoffice.css";

const Postoffice = () => {
  const [pincode, setPincode] = useState("");
  const [offices, setOffices] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (pincode.length !== 6) {
      setError("Enter valid 6 digit pincode");
      setOffices([]);
      return;
    }

    try {
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const data = await res.json();

      if (data[0].Status === "Success") {
        setOffices(data[0].PostOffice);
        setError("");
      } else {
        setError("No data found");
        setOffices([]);
      }
    } catch (err) {
      setError("API Error");
      setOffices([]);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Post Office Finder</h2>

      <input
        type="text"
        placeholder="Enter Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        maxLength="6"
        style={{ padding: "8px", width: "200px" }}
      />

      <button
        onClick={handleSearch}
        style={{ padding: "8px 15px", marginLeft: "10px" }}
      >
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginTop: "20px", display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {offices.map((office, index) => (
          <div
            key={index}
            style={{
              border: "5px solid #110901c4",
              borderTopLeftRadius: "50px",
              borderTopRightRadius: "20px",
              padding: "10px",
              margin: "10px auto",
              width: "300px",
              textAlign: "left",
            }}
          >
            <h4>{office.Name}</h4>
            <MarkAsUnreadIcon style={{ color: "black" }} />
            <p>Branch: {office.BranchType}</p>
            <p>District: {office.District}</p>
            <p>State: {office.State}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Postoffice;
