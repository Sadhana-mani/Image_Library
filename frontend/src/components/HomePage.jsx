import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap
import { Link } from "react-router-dom"; // Import Link for navigation

// Images in public/images/
const heroImage = "/images/hero-photo.jpg";
const galleryPhotos = [
  "/src/assets/pic2.jpg",
  "/src/assets/pic3.jpg",
  "/src/assets/pic5.jpg",
  "/src/assets/picimg3.jpg",
  "/src/assets/picimg5.jpg",
  "/src/assets/aimg5.jpeg",
];

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <header
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage: `url(/src/assets/picimg2.jpg)`,
          height: "80vh",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          position: "relative",
          width: "100%",
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        ></div>

        {/* Hero content */}
        <div className="position-relative container">
          <h1 className="display-2 fw-bold mb-4 text-uppercase">
            Capture Your Moments
          </h1>
          <p className="lead fs-4 mb-4">
            Explore breathtaking photos & timeless memories
          </p>
          <Link
            to="/photo" // Navigate to Photolibrary page
            className="btn btn-warning btn-lg px-5 py-3 shadow-lg fw-semibold"
          >
            Explore Gallery
          </Link>
        </div>
      </header>

      {/* Gallery Section */}
      <section id="gallery" className="container py-5">
  <h2 className="text-center fw-bold mb-5 fs-1 text-uppercase">
    Our Gallery
  </h2>
  <div className="row g-4">
    {galleryPhotos.map((photo, index) => (
      <div className="col-12 col-sm-6 col-md-4" key={index}>
        <div
          className="position-relative overflow-hidden rounded-4 shadow-lg"
          style={{ cursor: "pointer" }}
        >
          <img
            src={photo}
            alt={`Gallery ${index}`}
            className="img-fluid w-100"
            style={{
              height: "250px",      // fixed height for all images
              width: "100%",        // full width
              objectFit: "cover",   // crop & maintain aspect ratio
              transition: "transform 0.5s ease, filter 0.4s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.filter = "brightness(70%)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.filter = "brightness(100%)";
            }}
          />
          {/* Overlay text on hover */}
          <div
            className="position-absolute top-50 start-50 translate-middle text-white fw-semibold fs-5"
            style={{
              opacity: 0,
              transition: "opacity 0.4s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = 1)}
            onMouseOut={(e) => (e.currentTarget.style.opacity = 0)}
          >
            View Photo
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

    </div>
  );
};

export default HomePage;
