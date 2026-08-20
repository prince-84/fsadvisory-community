"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditSettingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [domains, setDomains] = useState([]);
  const [formData, setFormData] = useState({
    domain_id: "", site_name: "", logo_url: "", primary_color: "#000000", secondary_color: "#ffffff",
    contact_email: "", phone_number: "", meta_title: "", meta_description: "", meta_keywords: ""
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:8002/api/cms/domains").then(res => res.json()),
      fetch(`http://localhost:8002/api/cms/site-settings/${id}`).then(res => res.json())
    ]).then(([domainsData, settingData]) => {
      setDomains(domainsData);
      setFormData({
        domain_id: settingData.domain_id || "",
        site_name: settingData.site_name || "",
        logo_url: settingData.logo_url || "",
        primary_color: settingData.primary_color || "#000000",
        secondary_color: settingData.secondary_color || "#ffffff",
        contact_email: settingData.contact_email || "",
        phone_number: settingData.phone_number || "",
        meta_title: settingData.meta_title || "",
        meta_description: settingData.meta_description || "",
        meta_keywords: settingData.meta_keywords || ""
      });
      setFetching(false);
    }).catch(() => {
      setError("Failed to load settings data");
      setFetching(false);
    });
  }, [id]);

  const handleChange = (e: any) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");

    try {
      const res = await fetch(`http://localhost:8002/api/cms/site-settings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to update settings");
      }
      router.push("/settings"); router.refresh();
    } catch (err: any) {
      setError(err.message); setLoading(false);
    }
  };

  if (fetching) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6 space-x-4">
        <Link href="/settings" className="text-gray-500 hover:text-gray-800">&larr; Back</Link>
        <h2 className="text-2xl font-bold text-gray-800">Edit Site Settings</h2>
      </div>

      {error && <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6"><p className="text-red-700">{error}</p></div>}

      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Domain</label>
              <select name="domain_id" disabled value={formData.domain_id} className="w-full border-gray-300 rounded-md shadow-sm border p-2 bg-gray-100">
                <option value="">Select Domain</option>
                {domains.map((d: any) => <option key={d.id} value={d.id}>{d.domain_name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
              <input type="text" name="site_name" value={formData.site_name} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
              <input type="color" name="primary_color" value={formData.primary_color} onChange={handleChange} className="w-full h-10 border-gray-300 rounded-md shadow-sm border p-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Color</label>
              <input type="color" name="secondary_color" value={formData.secondary_color} onChange={handleChange} className="w-full h-10 border-gray-300 rounded-md shadow-sm border p-1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
              <input type="email" name="contact_email" value={formData.contact_email} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input type="text" name="phone_number" value={formData.phone_number} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label>
              <input type="text" name="logo_url" value={formData.logo_url} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 border-b pb-2 pt-4">SEO Settings</h3>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
              <input type="text" name="meta_title" value={formData.meta_title} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
              <textarea name="meta_description" rows={3} value={formData.meta_description} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
              <input type="text" name="meta_keywords" value={formData.meta_keywords} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" placeholder="real estate, offplan, dubai" />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow transition disabled:opacity-50">
              {loading ? "Saving..." : "Update Settings"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
