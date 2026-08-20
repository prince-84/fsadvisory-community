"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const allColumns = [
  { id: "id", label: "#" },
  { id: "image", label: "Image" },
  { id: "name", label: "Community Name" },
  { id: "slug", label: "Slug" },
  { id: "created_at", label: "Created At" },
  { id: "actions", label: "Actions" },
];

const defaultCols = ["id", "image", "name", "slug", "created_at", "actions"];

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedColumns, setSelectedColumns] = useState<string[]>(defaultCols);

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

  const handleSort = (key: string) => {
    if (key === 'actions' || key === 'image') return;
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const fetchCommunities = () => {
    fetch("http://localhost:8002/api/cms/communities")
      .then((res) => res.json())
      .then((data) => {
        setCommunities(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching communities:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    const saved = localStorage.getItem("comm_columns");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSelectedColumns(parsed);
        }
      } catch (e) {}
    }
    fetchCommunities();
  }, []);

  const toggleColumn = (colId: string) => {
    let updated;
    if (selectedColumns.includes(colId)) {
      if (selectedColumns.length === 1) return;
      updated = selectedColumns.filter((id) => id !== colId);
    } else {
      updated = [...selectedColumns, colId];
    }
    const ordered = allColumns.filter((c) => updated.includes(c.id)).map((c) => c.id);
    setSelectedColumns(ordered);
    localStorage.setItem("comm_columns", JSON.stringify(ordered));
  };

  const deleteCommunity = async (id: number) => {
    const Swal = (await import('sweetalert2')).default;
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0d9488',
      cancelButtonColor: '#f43f5e',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`http://localhost:8002/api/cms/communities/${id}`, { method: "DELETE" });
        if (res.ok) {
          Swal.fire('Deleted!', 'Community has been deleted.', 'success');
          fetchCommunities();
        } else {
          Swal.fire('Error!', 'Failed to delete community.', 'error');
        }
      } catch (err) {
        Swal.fire('Error!', 'An error occurred.', 'error');
      }
    }
  };

  const filteredCommunities = communities.filter((c: any) => {
    return c.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const sortedCommunities = [...filteredCommunities].sort((a: any, b: any) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    let aVal = a[key];
    let bVal = b[key];

    if (key === 'created_at') {
      aVal = a.created_at ? new Date(a.created_at).getTime() : 0;
      bVal = b.created_at ? new Date(b.created_at).getTime() : 0;
      return direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    const aString = String(aVal || '').toLowerCase();
    const bString = String(bVal || '').toLowerCase();
    
    if (!isNaN(Number(aVal)) && !isNaN(Number(bVal)) && aVal !== '' && bVal !== '') {
      return direction === 'asc' ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal);
    }

    if (aString < bString) return direction === 'asc' ? -1 : 1;
    if (aString > bString) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  const totalRecords = sortedCommunities.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, recordsPerPage]);

  const currentRecords = sortedCommunities.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Search communities..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all w-64 shadow-sm outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative group z-20">
            <button className="bg-white border border-slate-200 text-slate-700 font-medium text-sm px-4 py-2 rounded-lg shadow-sm hover:bg-slate-50 transition-all duration-300 flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
              <span>Columns</span>
            </button>
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-3 space-y-2 max-h-72 overflow-y-auto">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Display Columns</p>
                {allColumns.map(col => (
                  <label key={col.id} className="flex items-center space-x-3 cursor-pointer group/item px-2 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">
                    <input 
                      type="checkbox" 
                      checked={selectedColumns.includes(col.id)} 
                      onChange={() => toggleColumn(col.id)} 
                      disabled={selectedColumns.length === 1 && selectedColumns.includes(col.id)}
                      className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500 disabled:opacity-50 cursor-pointer" 
                    />
                    <span className="text-xs font-medium text-slate-700 group-hover/item:text-slate-900">{col.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <Link href="/communities/new" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg shadow-md shadow-teal-500/20 transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            <span>Add New Community</span>
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ring-1 ring-slate-900/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/50 border-b border-gray-100">
              <tr>
                {allColumns.map(col => (
                  selectedColumns.includes(col.id) && (
                    <th 
                      key={col.id} 
                      onClick={() => handleSort(col.id)}
                      className={`px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider whitespace-nowrap select-none ${['actions','image'].includes(col.id) ? 'cursor-default' : 'cursor-pointer hover:bg-slate-100 transition-colors group'} ${col.id === 'actions' ? 'text-right' : ''}`}
                    >
                      <div className={`flex items-center ${col.id === 'actions' ? 'justify-end' : 'gap-1'}`}>
                        {col.label}
                        {!['actions','image'].includes(col.id) && (
                          <span className={`flex flex-col transition-opacity ${sortConfig?.key === col.id ? 'opacity-100 text-teal-600' : 'opacity-0 group-hover:opacity-40 text-slate-400'}`}>
                            {sortConfig?.key === col.id ? (
                              sortConfig.direction === 'asc' ? (
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7"></path></svg>
                              ) : (
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                              )
                            ) : (
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  )
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={selectedColumns.length} className="px-6 py-8 text-center text-slate-400">
                    <div className="flex justify-center items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                      <span>Loading communities...</span>
                    </div>
                  </td>
                </tr>
              ) : currentRecords.length === 0 ? (
                <tr>
                  <td colSpan={selectedColumns.length} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <svg className="w-12 h-12 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                      <p>No communities found.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                currentRecords.map((comm: any) => (
                  <tr key={comm.id} className="bg-white hover:bg-slate-50/80 transition-colors duration-200 text-sm">
                    {selectedColumns.includes("id") && <td className="px-4 py-3 font-medium text-slate-500">#{comm.id}</td>}
                    {selectedColumns.includes("image") && (
                      <td className="px-4 py-3">
                        {comm.image_url ? (
                          <img src={comm.image_url} alt={comm.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-400 text-xs font-bold uppercase">
                            {comm.name.substring(0, 2)}
                          </div>
                        )}
                      </td>
                    )}
                    {selectedColumns.includes("name") && <td className="px-4 py-3 font-bold text-slate-800">{comm.name}</td>}
                    {selectedColumns.includes("slug") && <td className="px-4 py-3 font-medium text-slate-500">{comm.slug}</td>}
                    {selectedColumns.includes("created_at") && <td className="px-4 py-3 font-medium text-slate-600 whitespace-nowrap">{comm.created_at ? new Date(comm.created_at).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : "N/A"}</td>}
                    
                    {selectedColumns.includes("actions") && (
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Link href={`/communities/${comm.id}`} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                          </Link>
                          <button onClick={() => deleteCommunity(comm.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-gray-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500 font-medium">Show:</span>
              <select 
                value={recordsPerPage} 
                onChange={(e) => setRecordsPerPage(Number(e.target.value))}
                className="text-xs border-slate-200 rounded bg-white text-slate-600 py-1 pl-2 pr-6 focus:ring-teal-500 focus:border-teal-500 outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-xs text-slate-500 font-medium ml-2">Total {totalRecords} records</span>
            </div>
            
            <div className="flex space-x-1">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-2 py-1 text-xs font-medium rounded text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-teal-600 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-600 transition-colors"
              >
                Prev
              </button>
              
              {getPageNumbers().map((pageNum, idx) => (
                <button
                  key={idx}
                  onClick={() => typeof pageNum === 'number' ? setCurrentPage(pageNum) : null}
                  disabled={pageNum === '...'}
                  className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
                    currentPage === pageNum 
                      ? 'bg-teal-50 border-teal-200 text-teal-700' 
                      : pageNum === '...'
                        ? 'bg-transparent border-transparent text-slate-400 cursor-default'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-teal-600'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-2 py-1 text-xs font-medium rounded text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-teal-600 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-600 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
