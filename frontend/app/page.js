"use client";
import { useState, useEffect } from "react";
import AddBook from "./components/AddBook";
import DeleteBook from "./components/DeleteBook";
import Header from "./components/Header";
import AuthForm from "./components/AuthForm";

export default function LandingPage() {
  const [books, setBooks] = useState([]);
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const BACKEND_URL = "http://localhost:5000";

  // Fetch books from backend
  const fetchBooks = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/books`);
      if (!res.ok) throw new Error("Failed to fetch books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch user details from backend if token exists
  const fetchUser = async (savedToken) => {
    try {
      const res = await fetch(`${BACKEND_URL}/me`, {
        headers: { Authorization: `Bearer ${savedToken}` },
      });
      if (!res.ok) throw new Error("User fetch failed");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Load token + user on startup
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      fetchUser(savedToken); // Fetch user to match reservations
    }
    fetchBooks();
  }, []);

  // Reserve a book
  const handleReserve = async (id) => {
    if (!token) return;
    await fetch(`${BACKEND_URL}/books/${id}/reserve`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBooks();
  };

  // Unreserve a book
  const handleUnreserve = async (id) => {
    if (!token) return;
    await fetch(`${BACKEND_URL}/books/${id}/unreserve`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchBooks();
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  console.log("Books from backend:", books);

  return (
    <div>
      <Header />

      <main className="max-w-3xl mx-auto p-6">
        {!token ? (
          // Show login/signup if not authenticated
          <AuthForm setToken={setToken} setUser={setUser} />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">
                Welcome, {user?.name || "User"}
              </h1>
              <button
                onClick={handleLogout}
                className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
              >
                Logout
              </button>
            </div>

            {/* Show books */}
            <ul className="space-y-2">
              {books.map((book) => {
                const isReservedByUser =
                  !book.available && book.reservedBy === user?._id; // match logged-in user

                const canReserve =
                  token && user?.role !== "admin" && book.available;

                const canUnreserve =
                  token && user?.role !== "admin" && isReservedByUser;

                return (
                  <li key={book._id} className="border p-2 rounded shadow">
                    <h3 className="font-semibold">{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>Status: {book.available ? "Available" : "Reserved"}</p>
                    {book.image && (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-32 mt-2"
                      />
                    )}

                    {canReserve && (
                      <button
                        onClick={() => handleReserve(book._id)}
                        className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      >
                        Reserve
                      </button>
                    )}

                    {canUnreserve && (
                      <button
                        onClick={() => handleUnreserve(book._id)}
                        className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Unreserve
                      </button>
                    )}

                    {token && user?.role === "admin" && (
                      <DeleteBook
                        token={token}
                        bookId={book._id}
                        onDeleted={fetchBooks}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Admin can add books */}
            {user?.role === "admin" && (
              <AddBook token={token} onBookAdded={fetchBooks} />
            )}
          </>
        )}
      </main>
    </div>
  );
}
