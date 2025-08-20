// frontend/src/components/BookList.js
export default function BookList({
  books,
  user,
  handleReserve,
  handleUnreserve,
}) {
  return (
    <ul className="space-y-2">
      {books.map((book) => (
        <li key={book._id} className="border p-2 rounded shadow">
          <h3 className="font-semibold">{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Status: {book.available ? "Available" : "Reserved"}</p>

          {book.image && (
            <img
              src={book.image}
              alt={book.title}
              className="h-32 mt-2 object-cover"
            />
          )}

          {user && (
            <>
              {book.available ? (
                <button
                  onClick={() => handleReserve(book._id)}
                  className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Reserve
                </button>
              ) : book.reservedBy === user.id ? (
                <button
                  onClick={() => handleUnreserve(book._id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Unreserve
                </button>
              ) : null}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
