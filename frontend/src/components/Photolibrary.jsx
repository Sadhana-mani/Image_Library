import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function Photolibrary() {
  const defaultPhotos = [
    { id: "d1", title: "Stunning Sunset View", description: "Experience the vibrant colors of sunset over tranquil waters.", tags: "sunset, nature, travel", image: "/src/assets/img7.jpeg", default: true },
    { id: "d2", title: "Urban Night Lights", description: "Cityscapes illuminated by dazzling lights at night.", tags: "city, night, lights", image: "/src/assets/aimg1.jpg", default: true },
    { id: "d3", title: "Mountain Adventure", description: "A breathtaking trek into the wild mountains.", tags: "mountain, hiking, adventure", image: "/src/assets/aimg2.jpg", default: true },
    { id: "d4", title: "Calm Beach Day", description: "Golden sands and turquoise waters for a perfect getaway.", tags: "beach, ocean, holiday", image: "/src/assets/aimg4.jpeg", default: true },
    { id: "d5", title: "Forest Pathway", description: "A peaceful trail through lush green forests.", tags: "forest, nature, greenery", image: "/src/assets/img7.jpeg", default: true },
    { id: "d6", title: "Snowy Peaks", description: "Experience the serene white landscapes of snowy mountains.", tags: "snow, mountain, winter", image: "./src/assets/img8.jpeg", default: true },
    { id: "d7", title: "Desert Dunes", description: "Golden dunes stretching into the endless horizon.", tags: "desert, sand, travel", image: "./src/assets/img9.jpeg", default: true },
    { id: "d8", title: "Autumn Leaves", description: "Colorful leaves covering the streets during fall season.", tags: "autumn, fall, leaves", image: "./src/assets/nimg9.jpg", default: true },
    { id: "d9", title: "Starry Night Sky", description: "Millions of stars twinkling above in a clear sky.", tags: "night, stars, galaxy", image: "./src/assets/pic2.jpg", default: true },
    { id: "d10", title: "Countryside Fields", description: "Wide open fields with fresh breeze and greenery.", tags: "countryside, fields, farm", image: "./src/assets/pic3.jpg", default: true },
    { id: "d11", title: "Lakeside Serenity", description: "Crystal clear lake reflecting the sky and surrounding mountains.", tags: "lake, water, serenity", image: "./src/assets/pic5.jpg", default: true },
  ];

  const [photos, setPhotos] = useState(defaultPhotos);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  // Filter photos based on search term
  const filteredPhotos = photos.filter(
    (photo) =>
      photo.title.toLowerCase().includes(search.toLowerCase()) ||
      photo.description.toLowerCase().includes(search.toLowerCase()) ||
      (photo.tags && photo.tags.toLowerCase().includes(search.toLowerCase()))
  );

  const openModal = (photo = null) => {
    setShowModal(true);
    if (photo) {
      setEditMode(true);
      setCurrentPhoto(photo);
      setTitle(photo.title);
      setDescription(photo.description);
      setTags(photo.tags);
      setPreviewImages(photo.default ? [photo.image] : []);
      setImages([]);
    } else {
      setEditMode(false);
      setCurrentPhoto(null);
      setTitle("");
      setDescription("");
      setTags("");
      setImages([]);
      setPreviewImages([]);
    }
  };

  const closeModal = () => setShowModal(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setPreviewImages(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // If editing a default photo
    if (editMode && currentPhoto?.default) {
      const updated = { ...currentPhoto, title, description, tags };
      setPhotos(photos.map((p) => (p.id === currentPhoto.id ? updated : p)));
      closeModal();
      return;
    }

    // If uploading new photo
    if (!editMode && images.length > 0) {
      const tempId = Date.now();
      const newPhoto = { id: tempId, title, description, tags, image: URL.createObjectURL(images[0]), default: false };
      setPhotos([newPhoto, ...photos]);
      closeModal();
    }

    // Backend upload/edit
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("tags", tags);
    images.forEach((img) => formData.append("image", img));

    let url = "http://localhost:8000/photos/";
    let method = "POST";
    if (editMode && currentPhoto && !currentPhoto.default) {
      url = `http://localhost:8000/photos/${currentPhoto.id}/`;
      method = "PUT";
    }

    try {
      const response = await fetch(url, { method, body: formData });
      if (response.ok) {
        const updatedPhoto = await response.json();
        setPhotos((prev) =>
          prev.map((p) => (p.id === updatedPhoto.id ? updatedPhoto : p))
        );
        closeModal();
      } else {
        console.error("Upload/Edit failed");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const handleDelete = async (id) => {
    const photo = photos.find((p) => p.id === id);
    if (photo?.default) {
      setPhotos(photos.filter((p) => p.id !== id));
      return;
    }
    await fetch(`http://localhost:8000/photos/${id}/`, { method: "DELETE" });
    setPhotos(photos.filter((photo) => photo.id !== id));
  };

  return (
    <div>
      {/* Hero */}
      <div className="text-white text-center d-flex align-items-center justify-content-center" style={{ height: "50px", background: "linear-gradient(to right, #007bff, #6610f2)" }}>
        <h1 className="fw-bold display-5">Welcome to Your Photo Library</h1>
      </div>

      <div className="container py-5">
        {/* Search */}
        <div className="row mb-4">
          <div className="col-md-6 mx-auto">
            <input
              className="form-control form-control-lg shadow-sm"
              placeholder="🔍 Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Upload */}
        <div className="text-end mb-4">
          <button className="btn btn-success btn-lg shadow" onClick={() => openModal()}>
            Upload New Photo
          </button>
        </div>

        {/* Gallery */}
        <div className="row g-4">
          {filteredPhotos.length > 0 ? (
            filteredPhotos.map((photo) => (
              <div className="col-md-4 col-lg-3" key={photo.id}>
                <div className="card h-100 shadow-sm border-0 rounded-3 position-relative">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="card-img-top rounded-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold text-dark">{photo.title}</h5>
                    <p className="card-text text-muted small mb-2">{photo.description || "No description"}</p>
                    <div className="mb-2">
                      {photo.tags && photo.tags.split(",").map((tag, idx) => (
                        <span key={idx} className="badge bg-light text-dark me-1">#{tag.trim()}</span>
                      ))}
                    </div>
                  </div>
                  {/* Edit/Delete */}
                  <div className="position-absolute" style={{ bottom: "10px", right: "10px" }}>
                    <FaEdit className="text-warning me-3" style={{ cursor: "pointer", fontSize: "1.2rem" }} onClick={() => openModal(photo)} />
                    <FaTrash className="text-danger" style={{ cursor: "pointer", fontSize: "1.2rem" }} onClick={() => handleDelete(photo.id)} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No photos found for "{search}"</p>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show fade d-block" style={{ backgroundColor: "rgba(0,0,0,0.2)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow-lg">
              <form onSubmit={handleSubmit}>
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">{editMode ? "✏️ Edit " : "📤 Upload "}</h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <div className="modal-body">
                  {/* Preview */}
                  <div className="mb-3 d-flex flex-wrap">
                    {previewImages.map((src, idx) => (
                      <img key={idx} src={src} alt={`Preview ${idx}`} style={{ height: "150px", marginRight: "10px", marginBottom: "10px", objectFit: "cover", borderRadius: "8px" }} />
                    ))}
                  </div>
                  <input className="form-control mb-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                  <textarea className="form-control mb-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                  <input className="form-control mb-2" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
                  {!currentPhoto?.default && <input type="file" multiple className="form-control" onChange={handleFileChange} required={!editMode} />}
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">{editMode ? " Save Changes" : " Upload"}</button>
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Photolibrary;
