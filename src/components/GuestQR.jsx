import QRCode from "react-qr-code";

const GuestQR = () => {
  const guestUrl = `${window.location.origin}/guest-selfie`;

  return (
    <div className="qr-container">
      <h4>Guest QR Access</h4>
      <p>Show this to guests for instant face-matching registration.</p>
      <QRCode value={guestUrl} size={150} />
      <div className="url-display">
        <code>{guestUrl}</code>
        <button onClick={() => navigator.clipboard.writeText(guestUrl)}>Copy Link</button>
      </div>
    </div>
  );
};