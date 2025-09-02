import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SchoolList.css";

const SchoolList = ({ refreshTrigger }) => {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchSchools();
  }, [refreshTrigger]);

  const fetchSchools = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://mysqlschoolbackend-production.up.railway.app//api/schools");
      setSchools(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching schools:", err);
      setError("Failed to load schools. Please check if the server is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this school?")) {
      return;
    }

    setDeletingId(id);
    try {
      await axios.delete(`https://mysqlschoolbackend-production.up.railway.app//api/schools/${id}`);
      // Remove the school from the local state
      setSchools(schools.filter(school => school.id !== id));
      alert("School deleted successfully!");
    } catch (err) {
      console.error("Error deleting school:", err);
      alert("❌ Failed to delete school");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="school-list loading-container">
        <div className="loading-spinner"></div>
        <p>Loading schools...</p>
      </div>
    );
  }

  if (error) {
    return <div className="school-list error-message">{error}</div>;
  }

  return (
    <div className="school-list">
      <div className="school-list-header">
        <h2>School Directory</h2>
        <span className="school-count">{schools.length} {schools.length === 1 ? 'School' : 'Schools'}</span>
      </div>
      
      {schools.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏫</div>
          <h3>No schools found</h3>
          <p>Add your first school using the form above</p>
        </div>
      ) : (
        <div className="schools-grid">
          {schools.map((school) => (
            <div key={school.id} className="school-card">
              <div className="school-card-header">
                <h3 className="school-name">{school.name}</h3>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(school.id)}
                  disabled={deletingId === school.id}
                  title="Delete school"
                >
                  {deletingId === school.id ? (
                    <span className="delete-spinner"></span>
                  ) : (
                    '×'
                  )}
                </button>
              </div>
              
              <div className="school-details">
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">{school.address}, {school.city}, {school.state}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">📞</span>
                  <span className="detail-text">{school.contact}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">✉️</span>
                  <span className="detail-text">{school.email_id}</span>
                </div>
              </div>
              
              {school.image && (
                <div className="school-image-container">
                  <img 
                    src={`https://mysqlschoolbackend-production.up.railway.app//uploads/${school.image}`} 
                    alt={school.name}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
              
              {school.resume && (
                <div className="resume-link">
                  <a 
                    href={`https://mysqlschoolbackend-production.up.railway.app//uploads/${school.resume}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="download-btn"
                  >
                    📄 Download Resume
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SchoolList;