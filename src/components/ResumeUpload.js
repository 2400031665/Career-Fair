import React, { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);

    // Send file info to backend
    fetch("http://localhost:5000/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Student Name", // you can replace with real user input later
        fileName: uploadedFile.name,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message); // show backend response
      })
      .catch((err) => {
        console.error("Error uploading resume:", err);
        alert("Failed to upload resume");
      });
  };

  return (
    <div>
      <h3>Upload Resume</h3>
      <input type="file" onChange={handleUpload} />
      {file && <p>Uploaded: {file.name}</p>}
    </div>
  );
}

export default ResumeUpload;