"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    domain_id: "",
    title: "",
    slug: "",
    content: "",
    seo_title: "",
    seo_description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [domains, setDomains] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:8002/api/cms/domains")
      .then(res => res.json())
      .then(data => setDomains(data))
      .catch(console.error);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "title") {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      setFormData({ ...formData, title: value, slug });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:8002/api/cms/pages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to create page");
      }

      const Swal = (await import('sweetalert2')).default;
      await Swal.fire('Success!', 'Page created successfully.', 'success');
      router.push("/pages");
      router.refresh();
    } catch (err: any) {
      const Swal = (await import('sweetalert2')).default;
      Swal.fire('Error!', err.message || 'An error occurred.', 'error');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border-slate-200 text-slate-700 rounded-xl p-2.5 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none";

  return (
    <div className="w-full">
      <div className="flex items-center mb-6 space-x-4 shrink-0">
        <Link href="/pages" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Add New Page</h2>
          <p className="text-sm text-slate-500 font-medium">Create a new dynamic page</p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 text-rose-700 flex items-center space-x-3 shadow-sm">
          <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="flex-1 space-y-6">
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-slate-50/50">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Page Content</h3>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 gap-6 items-center">
                  <label className="text-xs font-bold text-slate-700">Domain <span className="text-teal-600">*</span></label>
                  <div className="col-span-2">
                    <select 
                      name="domain_id"
                      required 
                      value={formData.domain_id} 
                      onChange={handleChange as any}
                      className={inputClass}
                    >
                      <option value="">Select a domain</option>
                      {domains.map((d: any) => (
                        <option key={d.id} value={d.id}>{d.domain_name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 items-center">
                  <label className="text-xs font-bold text-slate-700">Page Title <span className="text-teal-600">*</span></label>
                  <div className="col-span-2">
                    <input 
                      type="text" 
                      name="title"
                      required 
                      value={formData.title} 
                      onChange={handleChange}
                      placeholder="e.g. Home page"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 items-center">
                  <label className="text-xs font-bold text-slate-700">Slug <span className="text-teal-600">*</span></label>
                  <div className="col-span-2">
                    <input 
                      type="text" 
                      name="slug"
                      required 
                      value={formData.slug} 
                      onChange={handleChange}
                      placeholder="e.g. home-page"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 items-start">
                  <label className="text-xs font-bold text-slate-700 mt-3">Content (HTML/Text)</label>
                  <div className="col-span-2">
                    <textarea 
                      name="content"
                      rows={12}
                      value={formData.content} 
                      onChange={handleChange}
                      placeholder="Write the page content here..."
                      className={inputClass + " font-mono text-xs leading-relaxed"}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-slate-50/50">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">SEO Details</h3>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 gap-6 items-center">
                  <label className="text-xs font-bold text-slate-700">Meta Title</label>
                  <div className="col-span-2">
                    <input 
                      type="text" 
                      name="seo_title"
                      value={formData.seo_title} 
                      onChange={handleChange}
                      placeholder="SEO Title"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-6 items-start">
                  <label className="text-xs font-bold text-slate-700 mt-3">Meta Description</label>
                  <div className="col-span-2">
                    <textarea 
                      name="seo_description"
                      rows={3}
                      value={formData.seo_description} 
                      onChange={handleChange}
                      placeholder="SEO Description..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-4 pt-2">
              <Link href="/pages" className="px-6 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors">
                Cancel
              </Link>
              <button 
                type="submit" 
                disabled={loading} 
                className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-semibold px-8 py-2.5 rounded-xl shadow-md shadow-teal-500/20 transition-all duration-300 disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Saving...</span>
                  </>
                ) : "Create Page"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
