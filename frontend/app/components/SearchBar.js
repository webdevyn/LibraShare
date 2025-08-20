"use client";
export default function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search by title, author, or category"
      className="w-full p-2 border rounded mb-4"
    />
  );
}
