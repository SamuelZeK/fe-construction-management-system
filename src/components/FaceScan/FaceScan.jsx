import "./FaceScan.css";

function FaceScan() {
  return (
    <div className="face-scan">
      <div className="face-scan-container">
        <div className="messages">
          <div className="message-local"></div>
          <div className="message-network"></div>
        </div>
        <div className="camera"></div>
        <button className="cancel">
          <span>x</span>Cancel
        </button>
      </div>
    </div>
  );
}

export default FaceScan;
