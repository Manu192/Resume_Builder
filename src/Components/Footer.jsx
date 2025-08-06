import React from 'react'
import Button from '@mui/material/Button';
import { FaFacebook, FaSquareInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <div className="container-fluid bg-primary text-light py-5">
        <div className="row">
          {/* Branding Section */}
          <div className="col-md-4 mb-3">
            <h1><span style={{ color: 'orange' }}>RB</span>uilder</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere porro unde cumque corrupti sint, molestias ut ad non ipsa rerum optio hic nulla tempore amet ducimus iste inventore, expedita eos.</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h4>Quick Links</h4>
            <ul className="list-unstyled">
              <li>🏠 Home</li>
              <li>📄 Resume Generator</li>
              <li>🕓 History</li>
            </ul>
          </div>

          {/* Newsletter + Icons */}
          <div className="col-md-4 mb-3">
            <h4>Contact us</h4>
            <div className="d-flex mb-3 gap-2">
              <input type="text" className='form-control' placeholder='Enter your email' />
              <Button variant="outlined" color="warning" className='text-center'>Subscribe</Button>
            </div>

            <div className="d-flex gap-5 fs-4 " style={{}}>
              <FaFacebook />
              <FaSquareInstagram />
              <FaLinkedin />
              <FaXTwitter />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer;
