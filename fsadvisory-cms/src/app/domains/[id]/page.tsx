"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditDomainPage() {
  const router = useRouter();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({ domain_name: "", is_active: true });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:8002/api/cms/domains/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Domain not found");
        return res.json();
      })
      .then((data) => {
        setFormData({ 
            domain_name: data.domain_name, 
            is_active: data.is_active ? true : false 
        });
        setFetching(false);
      })
      .catch((err) => {
        setError(err.message);
        setFetching(false);
      });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`http://localhost:8002/api/cms/domains/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to update domain");
      }

      router.push("/domains");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const inputClass = "w-full border-slate-200 text-slate-700 rounded-xl p-2.5 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none";

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64 space-x-3 text-teal-600">
        <div className="w-6 h-6 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="font-bold tracking-wide">Loading domain...</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center mb-6 space-x-4 shrink-0">
        <Link href="/domains" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Edit Domain</h2>
          <p className="text-sm text-slate-500 font-medium">Update settings for <span className="text-teal-600 font-bold">{formData.domain_name}</span></p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 flex items-center space-x-3 text-rose-700">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 ring-1 ring-slate-900/5 mb-10 max-w-4xl">
        <div className="p-8">
          <form id="domain-form" onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-3 gap-6 items-center">
              <label className="text-xs font-bold text-slate-700">Domain Name <span className="text-teal-600">*</span></label>
              <div className="col-span-2">
                <input 
                  type="text" 
                  required 
                  value={formData.domain_name} 
                  onChange={(e) => setFormData({...formData, domain_name: e.target.value})} 
                  className={inputClass} 
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 items-center">
              <label className="text-xs font-bold text-slate-700">Status</label>
              <div className="col-span-2 flex items-center space-x-8">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="is_active" checked={formData.is_active === true} onChange={() => setFormData({...formData, is_active: true})} className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-teal-500 transition-colors" />
                    <div className="absolute w-2.5 h-2.5 rounded-full bg-teal-500 scale-0 peer-checked:scale-100 transition-transform"></div>
                  </div>
                  <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Active</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="is_active" checked={formData.is_active === false} onChange={() => setFormData({...formData, is_active: false})} className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-teal-500 transition-colors" />
                    <div className="absolute w-2.5 h-2.5 rounded-full bg-teal-500 scale-0 peer-checked:scale-100 transition-transform"></div>
                  </div>
                  <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Inactive</span>
                </label>
              </div>
            </div>
          </form>

          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
            <button form="domain-form" type="submit" disabled={loading} className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-teal-500/20 transition-all duration-300 disabled:opacity-50 disabled:shadow-none flex items-center space-x-2">
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  <span>Saving Updates...</span>
                </>
              ) : (
                <>
                  <span>Save Configuration</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
