import React, { useState, useEffect } from "react";
import "./App.css";
import Form from "./Form";
import ConfirmationScreen from "./ConfirmationScreen";
import NavBar from "./NavBar";

const CONFIRM_STATE = "ConfirmState";

export default function App() {
  const [showPage, setShowPage] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    let conf = "/confirmscreen/";
    const path = window.location.pathname;
    if (path.includes(conf)) {
      setShowPage(CONFIRM_STATE);
      let id = path.replace(conf, "");
      setUserId(id.slice(0, 24));
    }
  }, []);

  return (
    <div className="App">
      <NavBar title={"Apply for Business Loans"} />
      <div className="form-container">
        {showPage !== CONFIRM_STATE ? (
          <Form
            onSubmit={(submission) => {
              console.log("Form submitted", submission);
            }}
          />
        ) : (
          <ConfirmationScreen userId={userId} />
        )}
      </div>
    </div>
  );
}
