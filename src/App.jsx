import Pagination from "./components/Pagination";
import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [artworks, setArtworks] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [totalEntries, setTotalEntries] = useState(0);

  
  const fetchArtworks = async (page) => {
    setLoading(true);
    try {
      const response = await axios.get(
        "https://api.artic.edu/api/v1/artworks",
        {
          params: {
            page,
            limit: 10,
            fields:
              "id,title,place_of_origin,artist_display,inscriptions,date_start,date_end",
          },
        },
      );
      setArtworks(response.data.data);
      console.log(response.data.data);
      setTotalPages(response.data.pagination.total_pages);
      setTotalEntries(response.data.pagination.total);
    } catch (error) {
      console.error("Error fetching artworks:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchArtworks(page);
  }, [page]);

  // Toggle individual row selection
  const toggleSelect = (id) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  // Select all rows on the current page
  const selectAllOnPage = () => {
    const newSet = new Set(selectedIds);
    artworks.forEach((art) => newSet.add(art.id));
    setSelectedIds(newSet);
  };

  // Deselect all rows on the current page
  const deselectAllOnPage = () => {
    const newSet = new Set(selectedIds);
    artworks.forEach((art) => newSet.delete(art.id));
    setSelectedIds(newSet);
  };

  const allSelectedOnPage = artworks.every((art) => selectedIds.has(art.id));
  return (
    <div className="min-h-screen w-full bg-white p-6">
      <h1 className="text-3xl font-bold mb-4 flex  justify-center">Art gallery</h1>
      <p className="flex items-center gap-2 font-medium">
        Selected rows: {selectedIds.size}
      </p>
      {loading && <p className="text-gray-500 mb-2">Loading...</p>}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">
                <input
                  type="checkbox"
                  checked={allSelectedOnPage}
                  onChange={() =>
                    allSelectedOnPage ? deselectAllOnPage() : selectAllOnPage()
                  }
                />
              </th>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Place of Origin</th>
              <th className="px-4 py-2 text-left">Artist</th>
              <th className="px-4 py-2 text-left">Inscription</th>
              <th className="px-4 py-2 text-left">Start Date</th>
              <th className="px-4 py-2 text-left">End Date</th>
            </tr>
          </thead>
          <tbody>
            {artworks.map((art) => (
              <tr
                key={art.id}
                className="border-t border-gray-100 hover: bg-gray-50"
              >
                <td className="px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(art.id)}
                    onChange={() => toggleSelect(art.id)}
                  />
                </td>
                <td className="px-4 py-2">{art.title || "-"}</td>
                <td className="px-4 py-2">{art.place_of_origin || "NA"}</td>
                <td className="px-4 py-2">{art.artist_display || "NA"}</td>
                <td className="px-4 py-2">{art.inscriptions || "NA"}</td>
                <td className="px-4 py-2">{art.date_start || "NA"}</td>
                <td className="px-4 py-2">{art.date_end || "NA"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    <Pagination
  currentPage={page}
  totalPages={totalPages}
  totalEntries={totalEntries}  // <-- add this
  entriesPerPage={10}           // <-- entries per page
  onPageChange={setPage}
/>
    </div>
  );
};

export default App;
