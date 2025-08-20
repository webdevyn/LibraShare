"use client";

export default function BookCard({ book }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="font-bold text-lg">{book.title}</h2>
      <p className="text-gray-600">Author: {book.author}</p>
      <p className="text-gray-500">{book.category}</p>
      <p className={book.available ? "text-green-600" : "text-red-600"}>
        {book.available ? "Available" : "Checked out"}
      </p>
    </div>
  );
}
