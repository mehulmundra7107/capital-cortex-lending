import React, { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Autocomplete
} from "@mui/material";
import axios from "axios";
import { stateData } from "./util/stateData";

const API_URL = import.meta.env.VITE_API_URL;

export default function Form({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    typeOfBusiness: "",
    businessAddress: "",
    businessDistrict: "",
    businessPinCode: "",
    businessState: "",
    amountApplied: ""
  });

  const [errors, setErrors] = useState({
    nameError: "",
    mobileNumberError: "",
    typeOfBusinessError: "",
    businessAddressError: "",
    businessDistrictError: "",
    businessPinCodeError: "",
    businessStateError: "",
    amountAppliedError: ""
  });

  const [applyButtonText, setApplyButtonText] = useState("Apply");

  const inputStyles = { width: "512px" };

  const change = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMobileChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) {
      setFormData({ ...formData, mobileNumber: value });
    }
  };

  const validate = () => {
    let isError = false;
    const newErrors = {
      nameError: "",
      mobileNumberError: "",
      typeOfBusinessError: "",
      businessAddressError: "",
      businessDistrictError: "",
      businessPinCodeError: "",
      businessStateError: "",
      amountAppliedError: ""
    };

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      isError = true;
      newErrors.mobileNumberError = "Please enter a valid Indian mobile number";
    }

    if (formData.typeOfBusiness.length < 1) {
      isError = true;
      newErrors.typeOfBusinessError = "Please enter type of your business";
    }

    if (formData.businessDistrict.length < 1) {
      isError = true;
      newErrors.businessDistrictError = "Please enter your district";
    }

    if (formData.businessPinCode.length !== 6) {
      isError = true;
      newErrors.businessPinCodeError = "Please enter correct 6 digit pincode";
    }

    if (formData.amountApplied.length < 1) {
      isError = true;
      newErrors.amountAppliedError = "Please enter the amount in rupees";
    }

    if (formData.businessState.length < 1) {
      isError = true;
      newErrors.businessStateError = "Please enter your state";
    }

    setErrors(newErrors);
    return isError;
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    const err = validate();
    if (!err) {
      setApplyButtonText("Applying.....");
      onSubmit(formData);
      let responseData = {
        name: formData.name,
        mobileNumber: formData.mobileNumber,
        typeOfBusiness: formData.typeOfBusiness,
        businessAddress: formData.businessAddress,
        businessDistrict: formData.businessDistrict,
        businessPinCode: formData.businessPinCode,
        businessState: formData.businessState,
        amountApplied: parseInt(formData.amountApplied),
        applicationStatus: 0
      };
      try {
        const response = await axios.post(
          `${API_URL}/addborrower`,
          responseData,
          { headers: { "Content-Type": "application/json" } }
        );
        setFormData({
          name: "",
          mobileNumber: "",
          typeOfBusiness: "",
          businessAddress: "",
          businessDistrict: "",
          businessPinCode: "",
          businessState: "",
          amountApplied: ""
        });
        window.location = response.data.consentUrl;
      } catch (error) {
        console.error("Error submitting form:", error);
        setApplyButtonText("Apply");
        alert("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <form>
      <TextField
        name="name"
        label="Full name"
        placeholder="Full name"
        value={formData.name}
        onChange={change}
        error={!!errors.nameError}
        helperText={errors.nameError}
        style={inputStyles}
        margin="normal"
      />
      <br />
      <TextField
        name="mobileNumber"
        label="Mobile Number"
        placeholder="10 digit Indian mobile number"
        value={formData.mobileNumber}
        onChange={handleMobileChange}
        error={!!errors.mobileNumberError}
        helperText={errors.mobileNumberError}
        style={inputStyles}
        margin="normal"
        inputProps={{ maxLength: 10 }}
        InputProps={{
          startAdornment: (
            <span style={{ marginRight: "8px", color: "#555" }}>+91</span>
          )
        }}
      />
      <br />
      <TextField
        select
        name="typeOfBusiness"
        label="Type of Business"
        value={formData.typeOfBusiness}
        onChange={change}
        error={!!errors.typeOfBusinessError}
        helperText={errors.typeOfBusinessError}
        style={inputStyles}
        margin="normal"
      >
        <MenuItem value="fashion">Fashion</MenuItem>
        <MenuItem value="hospitality">Hospitality</MenuItem>
        <MenuItem value="jewellery">Diamond, Gems and Jewellery</MenuItem>
        <MenuItem value="entertainment">Entertainment</MenuItem>
        <MenuItem value="daily-essentials">Daily Essentials</MenuItem>
      </TextField>
      <br />
      <TextField
        name="businessAddress"
        label="Business Address"
        placeholder="Business Address"
        value={formData.businessAddress}
        onChange={change}
        error={!!errors.businessAddressError}
        helperText={errors.businessAddressError}
        style={inputStyles}
        margin="normal"
      />
      <br />
      <TextField
        name="businessDistrict"
        label="District"
        placeholder="District"
        value={formData.businessDistrict}
        onChange={change}
        error={!!errors.businessDistrictError}
        helperText={errors.businessDistrictError}
        style={inputStyles}
        margin="normal"
      />
      <br />
      <TextField
        name="businessPinCode"
        label="Pincode"
        placeholder="6 digit pincode"
        value={formData.businessPinCode}
        onChange={change}
        error={!!errors.businessPinCodeError}
        helperText={errors.businessPinCodeError}
        style={inputStyles}
        margin="normal"
        inputProps={{ maxLength: 6 }}
      />
      <br />
      <div style={{ width: "512px", margin: "0 auto", textAlign: "left" }}>
        <Autocomplete
          options={stateData}
          getOptionLabel={(option) => option.text}
          onChange={(event, newValue) => {
            setFormData({ ...formData, businessState: newValue ? newValue.value : "" });
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="State"
              placeholder="State"
              error={!!errors.businessStateError}
              helperText={errors.businessStateError}
              margin="normal"
            />
          )}
        />
      </div>
      <br />
      <TextField
        name="amountApplied"
        label="Amount"
        placeholder="Loan Amount"
        type="number"
        value={formData.amountApplied}
        onChange={change}
        error={!!errors.amountAppliedError}
        helperText={errors.amountAppliedError}
        style={inputStyles}
        margin="normal"
      />
      <br />
      <br />
      <Button variant="contained" color="primary" onClick={onSubmitForm}>
        {applyButtonText}
      </Button>
      <br />
      <br />
      <br />
    </form>
  );
}
