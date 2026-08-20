"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import SearchableSelect from "@/components/SearchableSelect";

const allColumns = [
  { id: "id", label: "#" },
  { id: "title", label: "Property Name" },
  { id: "type", label: "Type" },
  { id: "developer", label: "Developer" },
  { id: "community", label: "Community" },
  { id: "status", label: "Status" },
  { id: "phase", label: "Phase" },
  { id: "publish_status", label: "Publish Status" },
  { id: "market", label: "Market" },
  { id: "price_per_sqft", label: "Price per Sqft" },
  { id: "starting_price", label: "Starting Price" },
  { id: "completion", label: "Completion" },
  { id: "created_at", label: "Created At" },
  { id: "actions", label: "Actions" },
];

const defaultCols = ["id", "title", "type", "developer", "phase", "publish_status", "created_at", "actions"];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [developers, setDevelopers] = useState<any[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedColumns, setSelectedColumns] = useState<string[]>(defaultCols);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedDeveloper, setSelectedDeveloper] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

  const handleSort = (key: string) => {
    if (key === 'actions') return;
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  useEffect(() => {
    const saved = localStorage.getItem("project_columns_v2");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSelectedColumns(parsed);
        }
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:8002/api/cms/projects?property_type=offplan").then(r => r.json()),
      fetch("http://localhost:8002/api/cms/developers").then(r => r.json()),
      fetch("http://localhost:8002/api/cms/property-types").then(r => r.json())
    ]).then(([projectsData, devs, types]) => {
      setProjects(projectsData);
      setDevelopers(devs);
      setPropertyTypes(types);
      setLoading(false);
    }).catch(error => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });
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
    localStorage.setItem("project_columns_v2", JSON.stringify(ordered));
  };

  const filteredProjects = projects.filter((p: any) => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = selectedType ? (p.bedrooms && Array.isArray(p.bedrooms) && p.bedrooms.some((b: any) => b.type === selectedType)) : true;
    const matchDev = selectedDeveloper ? String(p.developer_id) === String(selectedDeveloper) : true;
    return matchSearch && matchType && matchDev;
  });

  const getProjectTypes = (project: any) => {
    if (!project.bedrooms || !Array.isArray(project.bedrooms)) return "N/A";
    const types = project.bedrooms.map((b: any) => b.type).filter(Boolean);
    const uniqueTypes = [...new Set(types)];
    return uniqueTypes.length > 0 ? uniqueTypes.join(", ") : "N/A";
  };

  const sortedProjects = [...filteredProjects].sort((a: any, b: any) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    
    let aVal = a[key];
    let bVal = b[key];
    
    if (key === 'developer') {
      aVal = a.developer?.name || '';
      bVal = b.developer?.name || '';
    } else if (key === 'community') {
      aVal = a.community?.name || '';
      bVal = b.community?.name || '';
    } else if (key === 'type') {
      aVal = getProjectTypes(a);
      bVal = getProjectTypes(b);
    } else if (key === 'status') {
      aVal = a.property_type || '';
      bVal = b.property_type || '';
    } else if (key === 'phase') {
      aVal = a.status || '';
      bVal = b.status || '';
    } else if (key === 'completion') {
      aVal = `${a.completion_year || ''} ${a.completion_quarter || ''}`;
      bVal = `${b.completion_year || ''} ${b.completion_quarter || ''}`;
    } else if (key === 'created_at') {
      aVal = a.created_at ? new Date(a.created_at).getTime() : 0;
      bVal = b.created_at ? new Date(b.created_at).getTime() : 0;
    }

    if (aVal === bVal) return 0;
    
    if (key === 'created_at') {
      return direction === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    }

    const aString = String(aVal).toLowerCase();
    const bString = String(bVal).toLowerCase();
    
    if (!isNaN(Number(aVal)) && !isNaN(Number(bVal)) && aVal !== '' && bVal !== '') {
      return direction === 'asc' ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal);
    }

    if (aString < bString) return direction === 'asc' ? -1 : 1;
    if (aString > bString) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  const totalRecords = sortedProjects.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedDeveloper, recordsPerPage]);

  const currentRecords = sortedProjects.slice(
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
      
      {/* Filter Card & Actions */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center justify-between">
        
        {/* Search & Filters */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input 
              type="text" 
              placeholder="Search projects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all w-64 shadow-sm outline-none"
            />
          </div>

          <div className="w-40">
            <SearchableSelect 
              options={[{value: "", label: "All Types"}, ...propertyTypes.map((pt: any) => ({value: pt.name, label: pt.name}))]}
              value={selectedType}
              onChange={(val) => setSelectedType(String(val))}
              placeholder="All Types"
            />
          </div>
          
          <div className="w-48">
            <SearchableSelect 
              options={[{value: "", label: "All Developers"}, ...developers.map((dev: any) => ({value: dev.id, label: dev.name}))]}
              value={selectedDeveloper}
              onChange={(val) => setSelectedDeveloper(String(val))}
              placeholder="All Developers"
            />
          </div>
        </div>

        {/* Right side: Actions */}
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

          <Link href="/projects/new" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg shadow-md shadow-teal-500/20 transition-all duration-300 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            <span>Add New Project</span>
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
                      className={`px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider whitespace-nowrap select-none ${col.id === 'actions' ? 'text-right cursor-default' : 'cursor-pointer hover:bg-slate-100 transition-colors group'}`}
                    >
                      <div className={`flex items-center ${col.id === 'actions' ? 'justify-end' : 'gap-1'}`}>
                        {col.label}
                        {col.id !== 'actions' && (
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
                      <span>Loading projects...</span>
                    </div>
                  </td>
                </tr>
              ) : currentRecords.length === 0 ? (
                <tr>
                  <td colSpan={selectedColumns.length} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <svg className="w-12 h-12 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                      <p>No projects found matching your criteria.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                currentRecords.map((project: any) => (
                  <tr key={project.id} className="bg-white hover:bg-slate-50/80 transition-colors duration-200 text-sm">
                    {selectedColumns.includes("id") && <td className="px-4 py-3 font-medium text-slate-500">#{project.id}</td>}
                    {selectedColumns.includes("title") && <td className="px-4 py-3 font-bold text-slate-800">{project.title}</td>}
                    {selectedColumns.includes("type") && <td className="px-4 py-3 font-medium text-slate-600 capitalize">{getProjectTypes(project)}</td>}
                    {selectedColumns.includes("developer") && <td className="px-4 py-3 font-medium text-slate-600">{project.developer?.name || "N/A"}</td>}
                    {selectedColumns.includes("community") && <td className="px-4 py-3 font-medium text-slate-600">{project.community?.name || "N/A"}</td>}
                    {selectedColumns.includes("status") && (
                      <td className="px-4 py-3">
                        <span className={`ring-1 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide whitespace-nowrap ${project.property_type === 'listing' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' : 'bg-sky-50 text-sky-700 ring-sky-600/20'}`}>
                          {project.property_type === 'listing' ? 'Sale' : 'New'}
                        </span>
                      </td>
                    )}
                    {selectedColumns.includes("phase") && (
                      <td className="px-4 py-3">
                        <span className="bg-teal-50 text-teal-700 ring-1 ring-teal-600/20 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide whitespace-nowrap">
                          {project.status}
                        </span>
                      </td>
                    )}
                    {selectedColumns.includes("publish_status") && (
                      <td className="px-4 py-3">
                        <span className={`ring-1 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide whitespace-nowrap ${project.publish_status === 'Published' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' : 'bg-amber-50 text-amber-700 ring-amber-600/20'}`}>
                          {project.publish_status || 'Draft'}
                        </span>
                      </td>
                    )}
                    {selectedColumns.includes("market") && <td className="px-4 py-3 font-medium text-slate-600">{project.market || "N/A"}</td>}
                    {selectedColumns.includes("price_per_sqft") && <td className="px-4 py-3 font-medium text-slate-600">{project.price_per_sqft ? `AED ${project.price_per_sqft}` : "N/A"}</td>}
                    {selectedColumns.includes("starting_price") && <td className="px-4 py-3 font-medium text-slate-600">{project.starting_price ? `AED ${project.starting_price}` : "N/A"}</td>}
                    {selectedColumns.includes("completion") && <td className="px-4 py-3 font-medium text-slate-600 whitespace-nowrap">{project.completion_quarter} {project.completion_year}</td>}
                    {selectedColumns.includes("created_at") && <td className="px-4 py-3 font-medium text-slate-600 whitespace-nowrap">{project.created_at ? new Date(project.created_at).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : "N/A"}</td>}
                    
                    {selectedColumns.includes("actions") && (
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end items-center space-x-3">
                          <Link href={`/projects/${project.id}`} className="p-2 text-blue-600 hover:bg-blue-50 hover:text-blue-800 rounded-lg transition-colors" title="Edit">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                          </Link>
                          <button 
                            onClick={async () => {
                              const Swal = (await import('sweetalert2')).default;
                              const result = await Swal.fire({
                                title: 'Are you sure?',
                                text: "You won't be able to revert this!",
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#0ea5e9',
                                cancelButtonColor: '#ef4444',
                                confirmButtonText: 'Yes, delete it!'
                              });
                              if (result.isConfirmed) {
                                try {
                                  const res = await fetch(`http://localhost:8002/api/cms/projects/${project.id}`, { method: 'DELETE' });
                                  if (res.ok) {
                                    setProjects(projects.filter(p => p.id !== project.id));
                                    Swal.fire('Deleted!', 'Project has been deleted.', 'success');
                                  } else {
                                    Swal.fire('Error!', 'Failed to delete project.', 'error');
                                  }
                                } catch (e) {
                                  Swal.fire('Error!', 'An error occurred.', 'error');
                                }
                              }
                            }}
                            className="p-2 text-rose-500 hover:bg-rose-50 hover:text-rose-700 rounded-lg transition-colors" title="Delete"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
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
        
        {totalRecords > 0 && (
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white rounded-b-2xl">
            <div className="flex items-center space-x-4">
              <select 
                value={recordsPerPage}
                onChange={(e) => setRecordsPerPage(Number(e.target.value))}
                className="py-1.5 px-3 border border-slate-100 rounded-lg text-sm text-slate-500 font-medium focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9] bg-slate-50 hover:bg-slate-100 transition-colors appearance-none cursor-pointer pr-8 relative"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1em 1em' }}
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span className="text-sm text-slate-500 font-medium">
                Showing {Math.min((currentPage - 1) * recordsPerPage + 1, totalRecords)} to {Math.min(currentPage * recordsPerPage, totalRecords)} of {totalRecords.toLocaleString()} records
              </span>
            </div>
            
            <div className="flex items-center space-x-1">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              
              {getPageNumbers().map((pageNum, index) => (
                pageNum === '...' ? (
                  <span key={`dots-${index}`} className="w-7 h-7 flex items-center justify-center text-slate-400 text-xs">...</span>
                ) : (
                  <button 
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum as number)}
                    className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors ${currentPage === pageNum ? 'bg-[#0ea5e9] text-white shadow-md shadow-[#0ea5e9]/20' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    {pageNum}
                  </button>
                )
              ))}
              
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
