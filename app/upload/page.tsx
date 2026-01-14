"use client";

import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadPdf = async () => {
    if (!file) return alert("Select a PDF first");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      alert("PDF uploaded successfully ✅");
    } else {
      alert("Upload failed ❌");
    }
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Upload PDF</h1>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <button
        onClick={uploadPdf}
        disabled={loading}
        className="ml-4 px-4 py-2 bg-black text-white"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
    </main>
  );
}
