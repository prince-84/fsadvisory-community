"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DomainsPage() {
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDomains = () => {
    fetch("http://localhost:8002/api/cms/domains")
      .then((res) => res.json())
      .then((data) => {
        setDomains(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching domains:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchDomains();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this domain?")) return;
    try {
      const res = await fetch(`http://localhost:8002/api/cms/domains/${id}`, {
        method: "DELETE",
      });
      if (res.ok) fetchDomains();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-end items-center">
        <Link href="/domains/new" className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-teal-500/20 transition-all duration-300 flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          <span>Add New Domain</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ring-1 ring-slate-900/5">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50/50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-5 font-semibold text-xs text-slate-400 uppercase tracking-widest">Domain Name</th>
              <th className="px-6 py-5 font-semibold text-xs text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-5 font-semibold text-xs text-slate-400 uppercase tracking-widest">cPanel Status</th>
              <th className="px-6 py-5 font-semibold text-xs text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                  <div className="flex justify-center items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Loading domains...</span>
                  </div>
                </td>
              </tr>
            ) : domains.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <svg className="w-12 h-12 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                    <p>No domains found. Click "Add New Domain" to create one.</p>
                  </div>
                </td>
              </tr>
            ) : (
              domains.map((domain: any) => (
                <tr key={domain.id} className="bg-white hover:bg-slate-50/80 transition-colors duration-200">
                  <td className="px-6 py-4 font-bold text-slate-800">{domain.domain_name}</td>
                  <td className="px-6 py-4">
                    {domain.is_active ? (
                      <span className="bg-teal-50 text-teal-700 ring-1 ring-teal-600/20 text-xs font-bold px-2.5 py-1 rounded-md tracking-wide">Active</span>
                    ) : (
                      <span className="bg-rose-50 text-rose-700 ring-1 ring-rose-600/20 text-xs font-bold px-2.5 py-1 rounded-md tracking-wide">Inactive</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-700 ring-1 ring-blue-600/20 text-xs font-bold px-2.5 py-1 rounded-md tracking-wide capitalize">{domain.cpanel_status}</span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <Link href={`/domains/${domain.id}`} className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition">Edit</Link>
                    <button onClick={() => handleDelete(domain.id)} className="text-sm font-semibold text-rose-500 hover:text-rose-700 transition">Delete</button>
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
