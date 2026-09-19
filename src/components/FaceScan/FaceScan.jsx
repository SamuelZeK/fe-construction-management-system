import WebCam from "react-webcam";
import "./FaceScan.css";
import { useState, useEffect, useRef } from "react";

function FaceScan() {
  const [imgSrc, setImgSrc] = useState(null);
  const webcamRef = useRef(null);

  const capture = () => {
    setImgSrc(b64ToBlob(webcamRef.current.getScreenshot()));
  };

  const b64ToBlob = (dataUrl) => {
    const base64 = dataUrl.split(",")[1];
    const byteString = atob(base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new Blob([ab], { type: "image/jpeg" });
  };

  useEffect(() => {
    console.log("imgSrc", typeof imgSrc, imgSrc);
    const a = document.querySelector("a.download-image");
    a.href = imgSrc ? URL.createObjectURL(imgSrc) : "";
    console.log(a);
  }, [imgSrc]);
  return (
    <div className="face-scan">
      <div className="face-scan-container">
        <div className="messages">
          <div className="message-local"></div>
          <div className="message-network"></div>
        </div>
        <WebCam
          className="webcam camera"
          screenshotFormat="image/jpeg"
          width={700}
          height={400}
          ref={webcamRef}
        />
        <button className="cancel">
          <span>X</span>
          <span>Cancel</span>
        </button>
        <a className="download-image" download>
          Save
        </a>{" "}
        <button onClick={capture}>Take picture</button>
      </div>
    </div>
  );
}

export default FaceScan;
