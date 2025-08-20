"use client";

import { useState } from "react";

export default function AddBook({ token, onBookAdded }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const BACKEND_URL = "http://localhost:5000";

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BACKEND_URL}/api/books`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, author, category, image }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add book");

      // Clear form
      setTitle("");
      setAuthor("");
      setCategory("");
      setImage("");
      setError("");

      // Refresh book list
      onBookAdded();
      alert(data.message);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleAddBook} className="border p-4 rounded max-w-sm mb-6">
      <h2 className="text-xl font-bold mb-2">Add New Book</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="border p-1 w-full mb-2"
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="border p-1 w-full mb-2"
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border p-1 w-full mb-2"
      />
      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="border p-1 w-full mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 w-full">
        Add Book
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}
