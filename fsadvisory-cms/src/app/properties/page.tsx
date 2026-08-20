"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from Laravel Backend
    fetch("http://localhost:8002/api/cms/projects?property_type=listing")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching properties:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-end items-center">
        <Link href="/properties/new" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg shadow-md shadow-teal-500/20 transition-all duration-300 flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          <span>Add New Property</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ring-1 ring-slate-900/5">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50/50 border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">#</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">Property Name</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">Developer</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">Community</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">Publish Status</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider">Phase</th>
              <th className="px-4 py-3 font-semibold text-[11px] text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-slate-400">
                  <div className="flex justify-center items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Loading properties...</span>
                  </div>
                </td>
              </tr>
            ) : properties.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <svg className="w-12 h-12 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <p>No properties found. Click "Add New Property" to create one.</p>
                  </div>
                </td>
              </tr>
            ) : (
              properties.map((property: any) => (
                <tr key={property.id} className="bg-white hover:bg-slate-50/80 transition-colors duration-200 text-sm">
                  <td className="px-4 py-3 font-medium text-slate-500">#{property.id}</td>
                  <td className="px-4 py-3 font-bold text-slate-800">{property.title}</td>
                  <td className="px-4 py-3 font-medium text-slate-600">{property.developer?.name || 'N/A'}</td>
                  <td className="px-4 py-3 font-medium text-slate-600">{property.community?.name || 'N/A'}</td>
                  <td className="px-4 py-3">
                    <span className={`ring-1 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide whitespace-nowrap ${property.publish_status === 'Published' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' : 'bg-amber-50 text-amber-700 ring-amber-600/20'}`}>
                      {property.publish_status || 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-teal-50 text-teal-700 ring-1 ring-teal-600/20 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide whitespace-nowrap">
                      {property.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end items-center space-x-3">
                      <Link href={`/properties/${property.id}`} className="p-2 text-blue-600 hover:bg-blue-50 hover:text-blue-800 rounded-lg transition-colors" title="Edit">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                      </Link>
                      <button className="p-2 text-rose-500 hover:bg-rose-50 hover:text-rose-700 rounded-lg transition-colors" title="Delete">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
