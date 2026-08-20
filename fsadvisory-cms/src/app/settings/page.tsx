"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function SettingsPage() {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8002/api/cms/site-settings")
      .then((res) => res.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching settings:", error);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete these settings?")) return;
    try {
      await fetch(`http://localhost:8002/api/cms/site-settings/${id}`, { method: "DELETE" });
      setSettings(settings.filter((s: any) => s.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Site Settings</h2>
        <Link href="/settings/new" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow transition">
          + Add Settings for Domain
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4">Domain</th>
              <th className="px-6 py-4">Site Name</th>
              <th className="px-6 py-4">Contact Email</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center">Loading settings...</td></tr>
            ) : settings.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center">No settings found.</td></tr>
            ) : (
              settings.map((s: any) => (
                <tr key={s.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{s.domain?.domain_name || `ID: ${s.domain_id}`}</td>
                  <td className="px-6 py-4">{s.site_name || "N/A"}</td>
                  <td className="px-6 py-4">{s.contact_email || "N/A"}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="font-medium text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(s.id)} className="font-medium text-red-600 hover:underline">Delete</button>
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
