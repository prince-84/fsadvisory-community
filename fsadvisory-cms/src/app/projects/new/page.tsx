"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import MultiSelect from "@/components/MultiSelect";
import SearchableSelect from "@/components/SearchableSelect";

export default function NewProjectPage() {
  const router = useRouter();

  const [domains, setDomains] = useState<any[]>([]);
  const [developers, setDevelopers] = useState<any[]>([]);
  const [communities, setCommunities] = useState<any[]>([]);
  const [amenities, setAmenities] = useState<any[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    domain_id: "", developer_id: "", community_id: "", title: "", slug: "",
    headline: "", project_logo_text: "", market: "Primary", status: "Coming Soon",
    price_per_sqft: "", completion_year: "2030", completion_quarter: "Q1"
  });

  const [projectLogo, setProjectLogo] = useState<File | null>(null);

  const [bedrooms, setBedrooms] = useState([{ type: "Townhouses", size: "4 Br", price: "", area: "" }]);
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
      fetch("http://localhost:8002/api/cms/property-types").then(res => res.json())
    ]).then(([domainsData, developersData, communitiesData, amenitiesData, propertyTypesData]) => {
      setDomains(domainsData);
      setDevelopers(developersData);
      setCommunities(communitiesData);
      setAmenities(amenitiesData);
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
    const newBedrooms = [...bedrooms];
    newBedrooms[index] = { ...newBedrooms[index], [field]: value };
    setBedrooms(newBedrooms);
  };

  const handleRemoveBedroom = (index: number) => {
    setBedrooms(bedrooms.filter((_, i) => i !== index));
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
      Object.keys(formData).forEach(key => data.append(key, formData[key as keyof typeof formData]));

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
        throw new Error(err.message || "Failed to create project");
      }
      
      const resData = await res.json();
      const Swal = (await import('sweetalert2')).default;
      await Swal.fire('Success!', 'Project created successfully.', 'success');
      router.push(`/projects`);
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
        <Link href="/projects" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Add New Project</h2>
          <p className="text-sm text-slate-500 font-medium">Fill in the basic details to get started.</p>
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
          <form id="project-form" onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Domain <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <SearchableSelect 
                    options={[{value: "", label: "Select Domain"}, ...domains.map((d: any) => ({value: d.id, label: d.domain_name}))]}
                    value={formData.domain_id}
                    onChange={(val) => setFormData({ ...formData, domain_id: String(val) })}
                    placeholder="Select Domain"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Property Name <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <input type="text" name="title" required value={formData.title} onChange={handleChange} className={inputClass} placeholder="e.g., Bahamas 2" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Slug</label>
                <div className="col-span-2">
                  <input type="text" name="slug" required value={formData.slug} onChange={handleChange} className={`${inputClass} bg-slate-100 cursor-not-allowed`} placeholder="bahamas-2" readOnly />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Headline <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <input type="text" name="headline" required value={formData.headline} onChange={handleChange} className={inputClass} placeholder="e.g., Discover Luxury Living" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Project Logo Text</label>
                <div className="col-span-2">
                  <input type="text" name="project_logo_text" value={formData.project_logo_text} onChange={handleChange} className={inputClass} placeholder="e.g., Bahamas 2 Logo" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-start">
                <label className="text-xs font-bold text-slate-700 mt-2">Project Logo</label>
                <div className="col-span-2">
                  <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center relative group cursor-pointer hover:bg-teal-50 hover:border-teal-300 transition-all">
                    <input type="file" accept="image/*" onChange={(e) => setProjectLogo(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
                    {projectLogo ? (
                      <span className="text-xs text-teal-600 font-semibold px-2 text-center">{projectLogo.name}</span>
                    ) : (
                      <>
                        <svg className="w-8 h-8 text-slate-400 group-hover:text-teal-500 mb-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                        <span className="text-xs font-semibold text-slate-500 group-hover:text-teal-600 transition-colors">Upload Image</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-medium mt-2">Allowed types: png, jpg, svg (Max 2MB)</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Market <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <SearchableSelect 
                    options={[
                      {value: "Primary", label: "Primary"},
                      {value: "Secondary", label: "Secondary"}
                    ]}
                    value={formData.market}
                    onChange={(val) => setFormData({ ...formData, market: String(val) })}
                    placeholder="Select Market"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Community <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <SearchableSelect 
                    options={[{value: "", label: "Select Community"}, ...communities.map((c: any) => ({value: c.id, label: c.name}))]}
                    value={formData.community_id}
                    onChange={(val) => setFormData({ ...formData, community_id: String(val) })}
                    placeholder="Select Community"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Developer <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <SearchableSelect 
                    options={[{value: "", label: "Select Developer"}, ...developers.map((dev: any) => ({value: dev.id, label: dev.name}))]}
                    value={formData.developer_id}
                    onChange={(val) => setFormData({ ...formData, developer_id: String(val) })}
                    placeholder="Select Developer"
                    className="w-full"
                  />
                </div>
              </div>

              {/* Bedrooms Repeater */}
              <div className="grid grid-cols-3 gap-6 items-start border-t border-slate-100 pt-10">
                <div className="mt-2">
                  <label className="text-xs font-bold text-slate-700 block">Bedrooms</label>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Add property variations</p>
                </div>
                <div className="col-span-2 space-y-4">
                  {bedrooms.map((bed, index) => (
                    <div key={index} className="flex items-center space-x-3 w-full">
                      <div className="flex-[2]">
                        <SearchableSelect 
                          options={[{value: "", label: "Select Property Type"}, ...propertyTypes.map((pt: any) => ({value: pt.name, label: pt.name}))]}
                          value={bed.type}
                          onChange={(val) => handleBedroomChange(index, "type", String(val))}
                          placeholder="Property Type"
                        />
                      </div>
                      <div className="flex-1">
                        <SearchableSelect 
                          options={[
                            {value: "", label: "Bedrooms"},
                            ...["Studio", "1", "2", "3", "4", "5", "6", "7"].map(s => ({value: s + " Br", label: s + " Br"}))
                          ]}
                          value={bed.size}
                          onChange={(val) => handleBedroomChange(index, "size", String(val))}
                          placeholder="Bedrooms"
                        />
                      </div>
                      <input type="text" value={bed.price} onChange={(e) => handleBedroomChange(index, "price", e.target.value)} placeholder="Price (AED)" className={`${inputClass} flex-[1.5]`} />
                      <input type="text" value={bed.area} onChange={(e) => handleBedroomChange(index, "area", e.target.value)} placeholder="Area (Sq.ft)" className={`${inputClass} flex-[1.5]`} />
                      <button type="button" onClick={() => handleRemoveBedroom(index)} className="p-2 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-100 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setBedrooms([...bedrooms, { type: "Townhouses", size: "4 Br", price: "", area: "" }])} className="inline-flex items-center space-x-2 text-sm font-semibold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-4 py-2.5 rounded-xl transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    <span>Add Bedroom Type</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Price Per Sq.ft</label>
                <div className="col-span-2 relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">AED</span>
                  <input type="number" name="price_per_sqft" value={formData.price_per_sqft} onChange={handleChange} className={`${inputClass} pl-14`} placeholder="0.00" />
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
                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Mark Coming Soon</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input type="radio" name="status" value="Ready to Move" checked={formData.status === "Ready to Move"} onChange={handleChange} className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-full checked:border-teal-500 transition-colors" />
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-teal-500 scale-0 peer-checked:scale-100 transition-transform"></div>
                    </div>
                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">Mark Ready to Move</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Completion Date</label>
                <div className="col-span-2 flex space-x-4">
                  <div className="w-1/2">
                    <SearchableSelect 
                      options={[{value: "", label: "Year"}, ...[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => ({value: String(y), label: String(y)}))]}
                      value={formData.completion_year}
                      onChange={(val) => setFormData({ ...formData, completion_year: String(val) })}
                      placeholder="Year"
                    />
                  </div>
                  <div className="w-1/2">
                    <SearchableSelect 
                      options={[{value: "", label: "Quarter"}, ...["Q1", "Q2", "Q3", "Q4"].map(q => ({value: q, label: q}))]}
                      value={formData.completion_quarter}
                      onChange={(val) => setFormData({ ...formData, completion_quarter: String(val) })}
                      placeholder="Quarter"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-start">
                <label className="text-xs font-bold text-slate-700 mt-2">Attribute Tags</label>
                <div className="col-span-2">
                  <MultiSelect
                    options={["Offplan", "New", "Luxury", "Beachfront", "Investment", "Premium", "Golf Course", "Waterfront"]}
                    selectedValues={attributeTags}
                    onChange={setAttributeTags}
                    placeholder="Select attribute tags..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-start">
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
                      <input type="text" value={usp} onChange={(e) => handleUspChange(index, e.target.value)} placeholder="e.g. 5 Years Payment Plan" className={`${inputClass} flex-1`} />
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
             <button form="project-form" type="submit" disabled={loading} className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-teal-500/20 transition-all duration-300 disabled:opacity-50 disabled:shadow-none flex items-center space-x-2">
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Saving Project...</span>
                  </>
                ) : (
                  <>
                    <span>Save Project & Continue</span>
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
