import React from 'react';
import { FaFileAlt } from "react-icons/fa";
import { GrDocumentDownload } from "react-icons/gr";
import { Link } from 'react-router-dom';

function ResumeGenerator() {
  return (
    <div className="container mt-4 p-5">
      <h2 className='text-center mb-5 mt-5 text-primary'>
        Create a Job-Winning Resume in Minutes
      </h2>
      
      <div className="row justify-content-center g-4">
        <div className="col-md-5">
          <div className="card h-100 p-4 border-0 shadow-lg">
            <div className="text-center text-primary mb-3">
              <FaFileAlt size={48} />
            </div>
            <h3 className="text-center">Add Your Information</h3>
            <p className="text-center text-muted">
              Fill in your personal details, work experience, and education
            </p>
            <div className="mt-auto text-center">
              <span className="badge bg-primary rounded-pill">Step 1</span>
            </div>
          </div>
        </div>
        
        <div className="col-md-5">
          <div className="card h-100 p-4 border-0 shadow-lg">
            <div className="text-center text-danger mb-3">
              <GrDocumentDownload size={48} />
            </div>
            <h3 className="text-center">Customize Your Resume</h3>
            <p className="text-center text-muted">
              Choose from pre-written examples and tailor your content
            </p>
            <div className="mt-auto text-center">
              <span className="badge bg-primary rounded-pill">Step 2</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-5 mb-5 p-5">
       <Link to={"/form"}> <button className="btn btn-primary btn-lg px-4">
          Start Building Your Resume
        </button></Link>
      </div>
    </div>
  );
}

export default ResumeGenerator;