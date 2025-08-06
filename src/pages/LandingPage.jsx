import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <div
        className="container-fluid"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '100vh',
          color: 'white',
        }}
      >
        <div className="row">
          <div className="col-4"></div>

          <div className="col-4 text-center mt-5">
            <h3>Welcome to Job Seeker</h3>
            <p>Find your dream job with us!</p>
            <p>Explore various job opportunities and apply online.</p>

            <div
              className="card mb-5 p-4 mt-5"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(5px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#000',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
              }}
            >
              <div className="card-body">
                <h5 className="card-title">Get Started</h5>
                <p className="card-text">Filter out and find your Job.</p>
                <Link to="/resumegenerator" className="btn btn-primary">Let's Go!</Link>
              </div>
            </div>
          </div>

          <div className="col-4"></div>
        </div>
      </div>
    </>
  );
}

export default Home;
