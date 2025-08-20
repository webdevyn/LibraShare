"use client";

export default function DeleteBook({ token, bookId, onDeleted }) {
  if (!bookId) {
    console.warn("DeleteBook: No bookId provided");
    return null;
  }
  console.log("DeleteBook: Rendering for bookId:", bookId);

  const handleDelete = async () => {
    console.log("DeleteBook: handleDelete called for bookId:", bookId);

    if (!token) {
      console.warn("DeleteBook: No token provided");
      return;
    }

    const confirmed = confirm("Are you sure you want to delete this book?");
    console.log("DeleteBook: User confirmed?", confirmed);
    if (!confirmed) return;

    try {
      console.log("DeleteBook: Sending DELETE request to backend...");

      const res = await fetch(`http://localhost:5000/api/books/${bookId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("DeleteBook: Response received, status:", res.status);

      const data = await res.json();
      console.log("DeleteBook: Response JSON:", data);

      if (!res.ok) {
        console.error("DeleteBook: DELETE failed", data);
        throw new Error(data.message || "Delete failed");
      }

      console.log("DeleteBook: Book deleted successfully");
      alert(data.message);

      if (typeof onDeleted === "function") {
        onDeleted(); // refresh book list
      }
    } catch (err) {
      console.error("DeleteBook: Error during deletion", err);
      alert(err.message);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="mt-2 ml-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Delete
    </button>
  );
}
