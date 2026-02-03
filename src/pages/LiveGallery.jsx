import { useGallery } from "../context/GalleryContext";

export default function LiveGallery() {
  const { photos } = useGallery();

  return (
    <div className="container my-5">
      <h2>Live Gallery</h2>

      {photos.length === 0 && (
        <p className="text-muted mt-3">
          No photos yet. Capture from Live Camera.
        </p>
      )}

      <div className="row mt-3">
        {photos.map((photo, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <img src={photo} className="img-fluid rounded shadow" />
          </div>
        ))}
      </div>
    </div>
  );
}
