import React, { useState } from "react";
import axios from "axios";
import "./AddSchool.css";

const AddSchool = ({ onSchoolAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    contact: "",
    email_id: "",
    image: null,
    resume: null
  });

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === "image" && files && files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(files[0]);
    }
    
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    data.append("name", formData.name);
    data.append("address", formData.address);
    data.append("city", formData.city);
    data.append("state", formData.state);
    data.append("contact", formData.contact);
    data.append("email_id", formData.email_id);
    if (formData.image) data.append("image", formData.image);
    if (formData.resume) data.append("resume", formData.resume);

    try {
      await axios.post("https://mysqlschoolbackend-production.up.railway.app//api/schools", data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      alert("School added successfully!");
      
      // Reset form
      setFormData({
        name: "",
        address: "",
        city: "",
        state: "",
        contact: "",
        email_id: "",
        image: null,
        resume: null
      });
      setImagePreview(null);

      // Refresh school list
      if (onSchoolAdded) {
        onSchoolAdded();
      }
    } catch (err) {
      console.error("Error adding school:", err);
      alert("❌ Failed to add school");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-school-container">
      <div className="add-school-card">
        <h2 className="form-title">Add New School</h2>
        <form className="add-school-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>School Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
                placeholder="Enter school name"
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input 
                type="text" 
                name="city" 
                value={formData.city} 
                onChange={handleChange} 
                required 
                placeholder="Enter city"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Address</label>
              <input 
                type="text" 
                name="address" 
                value={formData.address} 
                onChange={handleChange} 
                required 
                placeholder="Enter full address"
              />
            </div>
            <div className="form-group">
              <label>State</label>
              <input 
                type="text" 
                name="state" 
                value={formData.state} 
                onChange={handleChange} 
                required 
                placeholder="Enter state"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Number</label>
              <input 
                type="text" 
                name="contact" 
                value={formData.contact} 
                onChange={handleChange} 
                required 
                placeholder="Enter contact number"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email_id" 
                value={formData.email_id} 
                onChange={handleChange} 
                required 
                placeholder="Enter email address"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group file-upload">
              <label>School Image</label>
              <div className="file-input-container">
                <label className="file-label">
                  <input 
                    type="file" 
                    name="image" 
                    accept="image/*" 
                    onChange={handleChange} 
                  />
                  <span className="file-custom">Choose Image</span>
                </label>
                {imagePreview && (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Preview" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner"></span>
                Adding School...
              </>
            ) : (
              "Add School"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddSchool;