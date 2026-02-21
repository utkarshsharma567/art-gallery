import React from 'react'

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  entriesPerPage,
  totalEntries
}) => {

    const startEntry = (currentPage - 1) * entriesPerPage + 1;
const endEntry = Math.min(currentPage * entriesPerPage, totalEntries);
    const getPages = () => {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push("...");

      pages.push(totalPages);
    }

    return pages;
  };
  return (
    <div className='relative'>
 <div className='absolute top-0 left-0 mt-4 p-6'>
<p>
    Showing {startEntry} to {endEntry} of {totalEntries} entries
  </p> </div>

    <div className="flex items-center absolute top-0 right-0 gap-2 mt-4 p-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 border rounded bg-white  hover:text-white hover:bg-blue-600 disabled:opacity-50 "
      >
        Prev
      </button>

      {getPages().map((p, i) =>
        p === "..." ? (
          <span key={i} className="px-3 py-2">...</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-4 py-2 border rounded ${
              currentPage === p
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 border rounded   hover:text-white bg-white hover:bg-blue-600 disabled:opacity-50"
      >
        next
      </button>
    </div>
    </div>
  )
}

export default Pagination