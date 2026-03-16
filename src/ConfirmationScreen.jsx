import React, { useState } from "react";
import { Button } from "@mui/material";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function ConfirmationScreen({ userId }) {
  const [btnText, setBtnText] = useState("Confirm");

  const handleClick = async () => {
    setBtnText("Submitting...");
    try {
      await axios.get(`${API_URL}/getdatasession?userid=${userId}`, {
        headers: { Accept: "application/json" }
      });
      setBtnText("Done");
      window.location = "/";
    } catch (error) {
      console.error("Error:", error);
      setBtnText("Done");
      window.location = "/";
    }
  };

  return (
    <div style={{ minHeight: "400px" }}>
      <h2>Your consent have been submitted successfully.</h2>
      <p>Click confirm to submit the loan application.</p>
      <strong>Thank You!!!</strong>
      <br />
      <br />
      <Button variant="contained" onClick={handleClick}>
        {btnText}
      </Button>
      <p>After Submitting. Please Wait for a bit. This step may take some time. (10-20 seconds)</p>
      <br />
      <p>Also Post Submission, your application will be under review for Bank Admin</p>
    </div>
  );
}
