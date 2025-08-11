import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import "./Upload.css";

const Upload = ({ onFileUpload }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === "application/pdf") {
            setFile(selectedFile);
            setError("");
        } else {
            setError("Please select a valid PDF file.");
            setFile(null);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file first.");
            return;
        }

        setUploading(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.post(`${API_BASE_URL}/upload-pdf/`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            onFileUpload(response.data);
            setFile(null);
            // Reset file input
            document.getElementById("file-input").value = "";
        } catch (error) {
            console.error("Upload error:", error);
            setError("Failed to upload file. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="upload-container">
            <input
                type="file"
                id="file-input"
                accept=".pdf"
                onChange={handleFileChange}
                className="file-input"
            />
            <button
                onClick={handleUpload}
                disabled={!file || uploading}
                className="upload-button"
            >
                {uploading ? "Uploading..." : "Upload PDF"}
            </button>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
};

export default Upload;