import React, { useState } from "react";
import { uploadReport } from "../services/api";

function UploadReport() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file");

    try {
      setStatus("Uploading...");
      await uploadReport(file);
      setStatus("✅ Report uploaded successfully");
    } catch (err) {
      setStatus("❌ Upload failed");
    }
  };

  return (
    <div>
      <h3>Upload Medical Report (PDF)</h3>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload}>Upload</button>
      <p>{status}</p>
    </div>
  );
}

export default UploadReport;
