"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import MultiSelect from "@/components/MultiSelect";

export default function NewPropertyPage() {
  const router = useRouter();

  const [domains, setDomains] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [communities, setCommunities] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [parentProjects, setParentProjects] = useState([]);
  const [propertyTypes, setPropertyTypes] = useState([]);

  const [formData, setFormData] = useState({
    domain_id: "", developer_id: "", community_id: "", parent_project_id: "", title: "", slug: "",
    headline: "", project_logo_text: "", market: "Secondary", status: "Ready to Move",
    price_per_sqft: "", completion_year: "2024", completion_quarter: "Q1",
    bedroom_type: "1 Br", starting_price: ""
  });

  const [bedrooms, setBedrooms] = useState([{ type: "Apartment", size: "", price: "" }]);
  const [projectLogo, setProjectLogo] = useState<File | null>(null);

  const [usps, setUsps] = useState([""]);
  const [attributeTags, setAttributeTags] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:8002/api/cms/domains").then(res => res.json()),
      fetch("http://localhost:8002/api/cms/developers").then(res => res.json()),
      fetch("http://localhost:8002/api/cms/communities").then(res => res.json()),
      fetch("http://localhost:8002/api/cms/amenities").then(res => res.json()),
      fetch("http://localhost:8002/api/cms/projects?property_type=offplan").then(res => res.json()),
      fetch("http://localhost:8002/api/cms/property-types").then(res => res.json())
    ]).then(([domainsData, developersData, communitiesData, amenitiesData, projectsData, propertyTypesData]) => {
      setDomains(domainsData);
      setDevelopers(developersData);
      setCommunities(communitiesData);
      setAmenities(amenitiesData);
      setParentProjects(projectsData);
      setPropertyTypes(propertyTypesData);
    });
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "title") {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      setFormData({ ...formData, title: value, slug });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleBedroomChange = async (index: number, field: string, value: string) => {
    if (field === "type" && value === "__ADD_NEW__") {
      const newType = window.prompt("Enter new property type:");
      if (!newType || newType.trim() === "") return;
      try {
        const res = await fetch("http://localhost:8002/api/cms/property-types", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ name: newType.trim() })
        });
        const data = await res.json();
        if (res.ok) {
          setPropertyTypes([...propertyTypes, data] as any);
          const newBedrooms = [...bedrooms];
          newBedrooms[index] = { ...newBedrooms[index], [field]: data.name };
          setBedrooms(newBedrooms);
        } else {
          alert(data.message || "Failed to add new type");
        }
      } catch (e) {
        alert("Error adding type");
      }
      return;
    }

    const newBedrooms = [...bedrooms];
    newBedrooms[index] = { ...newBedrooms[index], [field]: value };
    setBedrooms(newBedrooms);
  };

  const handleUspChange = (index: number, value: string) => {
    const newUsps = [...usps];
    newUsps[index] = value;
    setUsps(newUsps);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "bedroom_type" && key !== "starting_price" && value !== "") {
          data.append(key, value as string);
        }
      });

      data.append("property_type", "listing");

      if (projectLogo) {
        data.append("project_logo", projectLogo);
      }

      data.append("bedrooms", JSON.stringify(bedrooms));
      data.append("usps", JSON.stringify(usps.filter(u => u.trim() !== "")));
      data.append("attribute_tags", JSON.stringify(attributeTags));
      
      const amenityIds = selectedAmenities.map((name: string) => {
        const found = amenities.find((a: any) => a.name === name);
        return found ? found.id : null;
      }).filter((id: any) => id !== null);
      data.append("amenities", JSON.stringify(amenityIds));

      const res = await fetch("http://localhost:8002/api/cms/projects", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: data,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to create property listing");
      }
      
      const resData = await res.json();
      router.push(`/properties/${resData.id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message); setLoading(false);
    }
  };

  const inputClass = "w-full border-slate-200 text-slate-700 rounded-xl p-2.5 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none";

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center mb-6 space-x-4 shrink-0">
        <Link href="/properties" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Add New Listing Property</h2>
          <p className="text-sm text-slate-500 font-medium">Create a secondary market or standalone listing.</p>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 shrink-0 flex items-center space-x-3 text-rose-700">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 ring-1 ring-slate-900/5 mb-10">
        <div className="p-8">
          <form id="property-form" onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Master Project Link</label>
                <div className="col-span-2">
                  <select name="parent_project_id" value={formData.parent_project_id} onChange={handleChange} className={inputClass}>
                    <option value="">Standalone Listing (No Master Project)</option>
                    {parentProjects.map((p: any) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                  <p className="text-xs text-slate-400 mt-1">Select if this unit is part of an offplan project.</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center border-t border-slate-100 pt-8">
                <label className="text-xs font-bold text-slate-700">Domain <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <select name="domain_id" required value={formData.domain_id} onChange={handleChange} className={inputClass}>
                    <option value="">Select Domain</option>
                    {domains.map((d: any) => <option key={d.id} value={d.id}>{d.domain_name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Property Name <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <input type="text" name="title" required value={formData.title} onChange={handleChange} className={inputClass} placeholder="e.g., Luxury 2BR in Marina" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Slug</label>
                <div className="col-span-2">
                  <input type="text" name="slug" required value={formData.slug} onChange={handleChange} className={`${inputClass} bg-slate-100 cursor-not-allowed`} placeholder="luxury-2br-in-marina" readOnly />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Headline <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <input type="text" name="headline" required value={formData.headline} onChange={handleChange} className={inputClass} placeholder="e.g., Stunning Marina Views" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-start border-t border-slate-100 pt-8">
                <div className="mt-2">
                  <label className="text-xs font-bold text-slate-700 block">Bedroom Configuration</label>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Single bedroom selection</p>
                </div>
                <div className="col-span-2 space-y-4">
                  {bedrooms.map((bed, index) => (
                    <div key={index} className="flex space-x-3 items-center group">
                      <select value={bed.type} onChange={(e) => handleBedroomChange(index, "type", e.target.value)} className={`${inputClass} flex-1`}>
                        {propertyTypes.map((pt: any) => (
                          <option key={pt.id} value={pt.name}>{pt.name}</option>
                        ))}
                        <option value="__ADD_NEW__" className="font-bold text-teal-600">+ Add New Type</option>
                      </select>
                      <div className="flex-1 relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">AED</span>
                        <input type="number" name="starting_price" value={formData.starting_price} onChange={handleChange} placeholder="Starting Price" className={`${inputClass} pl-14`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Status</label>
                <div className="col-span-2 flex items-center space-x-8">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input type="radio" name="status" value="Coming Soon" checked={formData.status === "Coming Soon"} onChange={handleChange} className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-teal-500 transition-colors" />
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-teal-500 scale-0 peer-checked:scale-100 transition-transform"></div>
                    </div>
                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Coming Soon</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input type="radio" name="status" value="Ready to Move" checked={formData.status === "Ready to Move"} onChange={handleChange} className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-teal-500 transition-colors" />
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-teal-500 scale-0 peer-checked:scale-100 transition-transform"></div>
                    </div>
                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Ready to Move</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center border-t border-slate-100 pt-8">
                <label className="text-xs font-bold text-slate-700">Community <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <select name="community_id" required value={formData.community_id} onChange={handleChange} className={inputClass}>
                    <option value="">Select Community</option>
                    {communities.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Developer <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <select name="developer_id" required value={formData.developer_id} onChange={handleChange} className={inputClass}>
                    <option value="">Select Developer</option>
                    {developers.map((d: any) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-start pt-8 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-700 mt-2">Amenities</label>
                <div className="col-span-2">
                  <MultiSelect
                    options={amenities.map((a: any) => a.name)}
                    selectedValues={selectedAmenities}
                    onChange={setSelectedAmenities}
                    placeholder="Select property amenities..."
                  />
                </div>
              </div>

              {/* USPs Repeater */}
              <div className="grid grid-cols-3 gap-6 items-start border-t border-slate-100 pt-10">
                <div className="mt-2">
                  <label className="text-xs font-bold text-slate-700 block">Unique Selling Points</label>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Highlight key features</p>
                </div>
                <div className="col-span-2 space-y-4">
                  {usps.map((usp, index) => (
                    <div key={index} className="flex space-x-3 items-center">
                      <input type="text" value={usp} onChange={(e) => handleUspChange(index, e.target.value)} placeholder="e.g. Full Marina View" className={`${inputClass} flex-1`} />
                      <button type="button" onClick={() => setUsps(usps.filter((_, i) => i !== index))} className="w-12 h-12 flex items-center justify-center bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl shrink-0 transition-colors shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setUsps([...usps, ""])} className="inline-flex items-center space-x-2 text-sm font-semibold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-4 py-2.5 rounded-xl transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    <span>Add USP Feature</span>
                  </button>
                </div>
              </div>

          </form>

          {/* Save Button */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
             <button form="property-form" type="submit" disabled={loading} className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-teal-500/20 transition-all duration-300 disabled:opacity-50 disabled:shadow-none flex items-center space-x-2">
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Saving Property...</span>
                  </>
                ) : (
                  <>
                    <span>Save Listing & Continue</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </>
                )}
              </button>
          </div>
        </div>
      </div>
    </div>
  );
}
