"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import MultiSelect from "@/components/MultiSelect";
import dynamic from "next/dynamic";
import "suneditor/dist/css/suneditor.min.css";

const SunEditor = dynamic(() => import("suneditor-react"), { ssr: false });

export default function EditProjectPage() {
  const router = useRouter();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Basic Details");

  const [domains, setDomains] = useState<any[]>([]);
  const [developers, setDevelopers] = useState<any[]>([]);
  const [communities, setCommunities] = useState<any[]>([]);
  const [amenities, setAmenities] = useState<any[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<any[]>([]);

  const [publishing, setPublishing] = useState(false);

  const [formData, setFormData] = useState({
    domain_id: "", developer_id: "", community_id: "", title: "", slug: "",
    headline: "", project_logo_text: "", market: "Primary", status: "Coming Soon",
    price_per_sqft: "", completion_year: "2030", completion_quarter: "Q1",
    attributes_short_content: "", overview_image_short_content: "",
    latitude: "", longitude: "",
    meta_title: "", meta_description: "", keywords: "", heading_1: "",
    publish_status: "Draft"
  });

  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [existingCoverImage, setExistingCoverImage] = useState<string>("");
  const [interiorGalleryFiles, setInteriorGalleryFiles] = useState<File[]>([]);
  const [existingInteriorGallery, setExistingInteriorGallery] = useState<string[]>([]);
  const [exteriorGalleryFiles, setExteriorGalleryFiles] = useState<File[]>([]);
  const [existingExteriorGallery, setExistingExteriorGallery] = useState<string[]>([]);

  const [nearbyPlaces, setNearbyPlaces] = useState<any[]>([
    { title: "Nearby Places", type: "minutes", items: [{ name: "", minutes: "", image: null, existingImage: "" }] },
    { title: "Supermarkets & Mini Marts", type: "kilometer", items: [{ name: "", kilometer: "", location: "", image: null, existingImage: "" }] },
    { title: "GYMS & Fitness Studios", type: "kilometer", items: [{ name: "", kilometer: "", location: "", image: null, existingImage: "" }] },
    { title: "Salons & SPAS", type: "kilometer", items: [{ name: "", kilometer: "", location: "", image: null, existingImage: "" }] }
  ]);

  const [projectLogo, setProjectLogo] = useState<File | null>(null);
  const [existingLogoUrl, setExistingLogoUrl] = useState<string>("");

  const [bedrooms, setBedrooms] = useState([{ type: "Townhouses", size: "4 Br", price: "", area: "" }]);
  const [usps, setUsps] = useState([""]);
  const [paymentPlan, setPaymentPlan] = useState({ on_booking: "", on_construction: "", on_handover: "" });
  const [attributeTags, setAttributeTags] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOptions = { headers: { "Accept": "application/json" } };
    Promise.all([
      fetch("http://localhost:8002/api/cms/domains", fetchOptions).then(res => res.json()),
      fetch("http://localhost:8002/api/cms/developers", fetchOptions).then(res => res.json()),
      fetch("http://localhost:8002/api/cms/communities", fetchOptions).then(res => res.json()),
      fetch("http://localhost:8002/api/cms/amenities", fetchOptions).then(res => res.json()),
      fetch(`http://localhost:8002/api/cms/projects/${id}`, fetchOptions).then(async res => {
        if (!res.ok) throw new Error("Project not found");
        return res.json();
      }),
      fetch("http://localhost:8002/api/cms/property-types", fetchOptions).then(res => res.json())
    ]).then(([domainsData, developersData, communitiesData, amenitiesData, projectData, propertyTypesData]) => {
      setDomains(domainsData);
      setDevelopers(developersData);
      setCommunities(communitiesData);
      setAmenities(amenitiesData);
      setPropertyTypes(propertyTypesData);
      
      setFormData({
        domain_id: projectData.domain_id || "",
        developer_id: projectData.developer_id || "",
        community_id: projectData.community_id || "",
        title: projectData.title || "",
        slug: projectData.slug || "",
        headline: projectData.headline || "",
        project_logo_text: projectData.project_logo_text || "",
        market: projectData.market || "Primary",
        status: projectData.status || "Coming Soon",
        price_per_sqft: projectData.price_per_sqft || "",
        completion_year: projectData.completion_year || "2030",
        completion_quarter: projectData.completion_quarter || "Q1",
        attributes_short_content: projectData.attributes_short_content || "",
        overview_image_short_content: projectData.overview_image_short_content || "",
        latitude: projectData.latitude || "",
        longitude: projectData.longitude || "",
        meta_title: projectData.meta_title || "",
        meta_description: projectData.meta_description || "",
        keywords: projectData.keywords || "",
        heading_1: projectData.heading_1 || "",
        publish_status: projectData.publish_status || "Draft",
      });

      if (projectData.cover_image) setExistingCoverImage(projectData.cover_image);
      if (projectData.interior_gallery) setExistingInteriorGallery(projectData.interior_gallery);
      if (projectData.exterior_gallery) setExistingExteriorGallery(projectData.exterior_gallery);

      if (projectData.nearby_places && Array.isArray(projectData.nearby_places) && projectData.nearby_places.length > 0) {
        setNearbyPlaces(projectData.nearby_places.map((cat: any) => ({
          ...cat,
          items: (cat.items || []).map((item: any) => ({
             ...item,
             existingImage: item.image || "",
             image: null
          }))
        })));
      }

      if (projectData.bedrooms && Array.isArray(projectData.bedrooms) && projectData.bedrooms.length > 0) {
        setBedrooms(projectData.bedrooms);
      }
      if (projectData.usps && Array.isArray(projectData.usps) && projectData.usps.length > 0) {
        setUsps(projectData.usps);
      }
      if (projectData.attribute_tags && Array.isArray(projectData.attribute_tags)) {
        setAttributeTags(projectData.attribute_tags);
      }
      if (projectData.amenities && Array.isArray(projectData.amenities)) {
        setSelectedAmenities(projectData.amenities.map((a: any) => a.name || a));
      }
      if (projectData.payment_plan) {
        setPaymentPlan({
          on_booking: projectData.payment_plan.on_booking || "",
          on_construction: projectData.payment_plan.on_construction || "",
          on_handover: projectData.payment_plan.on_handover || ""
        });
      }
      if (projectData.project_logo) {
        setExistingLogoUrl(projectData.project_logo);
      }
      
      setFetching(false);
    }).catch((err) => {
      setError(err.message || "Failed to load project data");
      setFetching(false);
    });
  }, [id]);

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
          setPropertyTypes([...propertyTypes, data]);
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

  const handlePublish = async () => {
    if (formData.publish_status === 'Published') return;
    try {
      setPublishing(true);
      const res = await fetch(`http://localhost:8002/api/cms/projects/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ _method: "PUT", publish_status: "Published" })
      });
      if (res.ok) {
        setFormData({ ...formData, publish_status: "Published" });
      }
      setPublishing(false);
    } catch (e) {
      setPublishing(false);
      setError("Failed to publish");
    }
  };

  const handleUspChange = (index: number, value: string) => {
    const newUsps = [...usps];
    newUsps[index] = value;
    setUsps(newUsps);
  };

  const handleTagToggle = (tag: string, type: 'attribute' | 'amenity') => {
    if (type === 'attribute') {
      setAttributeTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    } else {
      setSelectedAmenities(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    }
  };

  const handleNearbyPlaceChange = (catIndex: number, itemIndex: number, field: string, value: any) => {
    const newPlaces = [...nearbyPlaces];
    newPlaces[catIndex].items[itemIndex][field] = value;
    setNearbyPlaces(newPlaces);
  };

  const addNearbyPlaceItem = (catIndex: number) => {
    const newPlaces = [...nearbyPlaces];
    const type = newPlaces[catIndex].type;
    const newItem = type === "minutes" 
      ? { name: "", minutes: "", image: null, existingImage: "" }
      : { name: "", kilometer: "", location: "", image: null, existingImage: "" };
    newPlaces[catIndex].items.push(newItem);
    setNearbyPlaces(newPlaces);
  };

  const removeNearbyPlaceItem = (catIndex: number, itemIndex: number) => {
    const newPlaces = [...nearbyPlaces];
    newPlaces[catIndex].items.splice(itemIndex, 1);
    setNearbyPlaces(newPlaces);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value as string);
      });

      data.append("_method", "PUT");
      data.append("property_type", "offplan");

      if (projectLogo) data.append("project_logo", projectLogo);
      if (coverImageFile) data.append("cover_image", coverImageFile);
      
      interiorGalleryFiles.forEach((file) => { data.append(`interior_gallery_files[]`, file); });
      data.append("interior_gallery", JSON.stringify(existingInteriorGallery));

      exteriorGalleryFiles.forEach((file) => { data.append(`exterior_gallery_files[]`, file); });
      data.append("exterior_gallery", JSON.stringify(existingExteriorGallery));

      const nearbyPlacesPayload = nearbyPlaces.map((category, catIndex) => {
        return {
          title: category.title,
          type: category.type,
          items: category.items.map((item: any, itemIndex: number) => {
            if (item.image instanceof File) {
               data.append(`nearby_places_images[${catIndex}][${itemIndex}]`, item.image);
            }
            return {
              name: item.name,
              minutes: item.minutes,
              kilometer: item.kilometer,
              location: item.location,
              image: item.existingImage
            };
          })
        };
      });
      data.append("nearby_places", JSON.stringify(nearbyPlacesPayload));

      data.delete("bedrooms");
      data.append("bedrooms", JSON.stringify(bedrooms));
      data.delete("usps");
      data.append("usps", JSON.stringify(usps.filter(u => u.trim() !== "")));
      data.delete("attribute_tags");
      data.append("attribute_tags", JSON.stringify(attributeTags));
      
      const amenityIds = selectedAmenities.map((name: string) => {
        const found = amenities.find((a: any) => a.name === name);
        return found ? found.id : null;
      }).filter((id: any) => id !== null);
      data.append("amenities", JSON.stringify(amenityIds));

      data.delete("payment_plan");
      data.append("payment_plan", JSON.stringify(paymentPlan));

      const res = await fetch(`http://localhost:8002/api/cms/projects/${id}`, {
        method: "POST", 
        headers: { "Accept": "application/json" },
        body: data,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to update project");
      }
      
      const Swal = (await import('sweetalert2')).default;
      await Swal.fire('Updated!', 'Project updated successfully.', 'success');
      router.push("/projects"); 
      router.refresh();
    } catch (err: any) {
      const Swal = (await import('sweetalert2')).default;
      Swal.fire('Error!', err.message || 'An error occurred.', 'error');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { name: "Basic Details", icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    { name: "Payment Plans", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    { name: "Content", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
    { name: "Nearby Places", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
    { name: "Map", icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" },
    { name: "Photo Gallery", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { name: "SEO", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" }
  ];

  const inputClass = "w-full border-slate-200 text-slate-700 rounded-xl p-2.5 text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm outline-none";

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64 space-x-3 text-teal-600">
        <div className="w-6 h-6 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="font-bold tracking-wide">Loading project configuration...</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center mb-6 space-x-4 shrink-0">
        <Link href="/projects" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div className="flex-1 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Edit Configuration</h2>
            <p className="text-sm text-slate-500 font-medium">Update details for <span className="font-bold text-teal-600">{formData.title}</span></p>
          </div>
          <button 
             onClick={handlePublish}
             disabled={formData.publish_status === 'Published' || publishing}
             className={`px-5 py-2.5 rounded-xl font-bold shadow-sm transition-all flex items-center space-x-2 ${formData.publish_status === 'Published' ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20 disabled:opacity-70 disabled:cursor-wait'}`}
          >
             {publishing ? (
               <>
                 <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
                 Publishing...
               </>
             ) : formData.publish_status === 'Published' ? 'Published' : 'Publish'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 shrink-0 flex items-center space-x-3 text-rose-700">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 ring-1 ring-slate-900/5 mb-10 flex overflow-hidden">
        
        {/* Sidebar Tabs */}
        <div className="w-72 border-r border-slate-100 bg-slate-50/50 flex flex-col shrink-0 min-h-[600px]">
          <div className="p-4 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ease-out text-left ${
                  activeTab === tab.name 
                    ? "bg-white text-teal-700 font-bold shadow-sm ring-1 ring-slate-900/5" 
                    : "text-slate-500 hover:bg-white/60 hover:text-slate-800 font-medium"
                }`}
              >
                <svg className={`w-5 h-5 ${activeTab === tab.name ? "text-teal-600" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeTab === tab.name ? 2 : 1.5} d={tab.icon}></path>
                </svg>
                <span className="text-sm">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-10 bg-white">
          {activeTab === "Basic Details" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
              
              <div className="grid grid-cols-3 gap-6 items-center">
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
                  <input type="text" name="title" required value={formData.title} onChange={handleChange} className={inputClass} placeholder="e.g., Bahamas 2" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Slug</label>
                <div className="col-span-2">
                  <input type="text" name="slug" required value={formData.slug} onChange={handleChange} className={inputClass} placeholder="bahamas-2" />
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
                  <div className="flex items-center space-x-6">
                    {existingLogoUrl && !projectLogo && (
                       <div className="w-32 h-32 rounded-2xl bg-slate-50 border-2 border-slate-200 p-2 shadow-sm relative group overflow-hidden">
                          <img src={`http://localhost:8002${existingLogoUrl}`} alt="Logo" className="w-full h-full object-contain" />
                          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-xs font-bold">Current Logo</span>
                          </div>
                       </div>
                    )}
                    <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center relative group cursor-pointer hover:bg-teal-50 hover:border-teal-300 transition-all">
                      <input type="file" accept="image/*" onChange={(e) => setProjectLogo(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
                      {projectLogo ? (
                        <span className="text-xs text-teal-600 font-semibold px-2 text-center">{projectLogo.name}</span>
                      ) : (
                        <>
                          <svg className="w-8 h-8 text-slate-400 group-hover:text-teal-500 mb-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                          <span className="text-xs font-semibold text-slate-500 group-hover:text-teal-600 transition-colors">Change Image</span>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 font-medium mt-3">Allowed types: png, jpg, svg (Max 2MB)</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
                <label className="text-xs font-bold text-slate-700">Market <span className="text-teal-600">*</span></label>
                <div className="col-span-2">
                  <select name="market" value={formData.market} onChange={handleChange} className={inputClass}>
                    <option value="Primary">Primary</option>
                    <option value="Secondary">Secondary</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 items-center">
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

              {/* Bedrooms Repeater */}
              <div className="grid grid-cols-3 gap-6 items-start border-t border-slate-100 pt-10">
                <div className="mt-2">
                  <label className="text-xs font-bold text-slate-700 block">Bedrooms</label>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Add property variations</p>
                </div>
                <div className="col-span-2 space-y-4">
                  {bedrooms.map((bed, index) => (
                    <div key={index} className="flex space-x-3 items-center group">
                        <select value={bed.type} onChange={(e) => handleBedroomChange(index, "type", e.target.value)} className={`${inputClass} flex-[2]`}>
                          {propertyTypes.map((pt: any) => (
                            <option key={pt.id} value={pt.name}>{pt.name}</option>
                          ))}
                          <option value="__ADD_NEW__" className="font-bold text-teal-600">+ Add New Type</option>
                        </select>
                      <select value={bed.size} onChange={(e) => handleBedroomChange(index, "size", e.target.value)} className={`${inputClass} flex-1`}>
                        <option value="1 Br">1 Br</option>
                        <option value="2 Br">2 Br</option>
                        <option value="3 Br">3 Br</option>
                        <option value="4 Br">4 Br</option>
                        <option value="5 Br">5 Br</option>
                        <option value="6 Br">6+ Br</option>
                      </select>
                      <input type="number" value={bed.price} onChange={(e) => handleBedroomChange(index, "price", e.target.value)} placeholder="Price (AED)" className={`${inputClass} flex-[1.5]`} />
                      <input type="number" value={bed.area} onChange={(e) => handleBedroomChange(index, "area", e.target.value)} placeholder="Area (Sq.ft)" className={`${inputClass} flex-[1.5]`} />
                      
                      <button type="button" onClick={() => setBedrooms(bedrooms.filter((_, i) => i !== index))} className="w-12 h-12 flex items-center justify-center bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl shrink-0 transition-colors shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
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
                  <select name="completion_year" value={formData.completion_year} onChange={handleChange} className={`${inputClass} w-1/2`}>
                    {Array.from({length: 15}, (_, i) => 2024 + i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                  <select name="completion_quarter" value={formData.completion_quarter} onChange={handleChange} className={`${inputClass} w-1/2`}>
                    <option value="Q1">Q1</option>
                    <option value="Q2">Q2</option>
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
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
                  <label className="text-sm font-bold text-slate-700 block">Unique Selling Points</label>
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
          ) : activeTab === "Payment Plans" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">Setup Payment Plans</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-6 items-center">
                    <label className="text-sm font-bold text-slate-700">On Booking</label>
                    <div className="col-span-2">
                      <input type="number" value={paymentPlan.on_booking} onChange={(e) => setPaymentPlan({...paymentPlan, on_booking: e.target.value})} className={inputClass} placeholder="e.g., 20" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-6 items-center">
                    <label className="text-sm font-bold text-slate-700">On Construction</label>
                    <div className="col-span-2">
                      <input type="number" value={paymentPlan.on_construction} onChange={(e) => setPaymentPlan({...paymentPlan, on_construction: e.target.value})} className={inputClass} placeholder="e.g., 55" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-6 items-center">
                    <label className="text-sm font-bold text-slate-700">On Handover</label>
                    <div className="col-span-2">
                      <input type="number" value={paymentPlan.on_handover} onChange={(e) => setPaymentPlan({...paymentPlan, on_handover: e.target.value})} className={inputClass} placeholder="e.g., 25" />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          ) : activeTab === "Content" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">Setup Content</h3>
                <div className="space-y-10">
                  <div>
                    <label className="text-sm font-bold text-slate-800 block mb-3">Add Attributes Short Content</label>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                      <SunEditor 
                        setContents={formData.attributes_short_content} 
                        onChange={(content) => setFormData({...formData, attributes_short_content: content})}
                        setOptions={{
                          minHeight: '200px',
                          buttonList: [
                            ['formatBlock', 'font', 'fontSize'],
                            ['bold', 'underline', 'italic', 'strike'],
                            ['fontColor', 'hiliteColor'],
                            ['align', 'list', 'lineHeight'],
                            ['table', 'link', 'image', 'video'],
                            ['fullScreen', 'codeView']
                          ]
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-800 block mb-3">Add Overview Image Short Content</label>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                      <SunEditor 
                        setContents={formData.overview_image_short_content} 
                        onChange={(content) => setFormData({...formData, overview_image_short_content: content})}
                        setOptions={{
                          minHeight: '200px',
                          buttonList: [
                            ['formatBlock', 'font', 'fontSize'],
                            ['bold', 'underline', 'italic', 'strike'],
                            ['fontColor', 'hiliteColor'],
                            ['align', 'list', 'lineHeight'],
                            ['table', 'link', 'image', 'video'],
                            ['fullScreen', 'codeView']
                          ]
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          ) : activeTab === "Map" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">Add Map Coordinates</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Latitude</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <input type="text" name="latitude" value={formData.latitude} onChange={handleChange} className={`${inputClass} pl-11`} placeholder="25.026862407770068" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Longitude</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <input type="text" name="longitude" value={formData.longitude} onChange={handleChange} className={`${inputClass} pl-11`} placeholder="55.309958929299455" />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          ) : activeTab === "Photo Gallery" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">Photo Gallery</h3>
                
                <div className="space-y-10">
                  {/* Cover Image */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Cover Image (700x500)</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center bg-slate-50 relative group cursor-pointer hover:bg-teal-50 hover:border-teal-300 transition-all min-h-[300px]">
                      <input type="file" accept="image/*" onChange={(e) => setCoverImageFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      {coverImageFile || existingCoverImage ? (
                        <div className="absolute inset-2 rounded-xl overflow-hidden">
                          <img src={coverImageFile ? URL.createObjectURL(coverImageFile) : `http://localhost:8002${existingCoverImage}`} alt="Cover" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="text-center">
                          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-slate-400 group-hover:text-teal-500 transition-colors">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                          </div>
                          <span className="text-sm font-semibold text-slate-500 group-hover:text-teal-600 transition-colors">Drop files here or click to upload.</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 font-medium mt-3">Allowed file types: png, jpg, jpeg.</p>
                  </div>

                  {/* Interior Gallery */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Interior Gallery</label>
                    <p className="text-xs font-semibold text-slate-800 mb-2">Upload Images To The Gallery</p>
                    <div className="border-2 border-dashed border-sky-300 rounded-xl p-8 flex flex-col items-center justify-center bg-sky-50 relative cursor-pointer hover:bg-sky-100 transition-all">
                      <input type="file" multiple accept="image/*" onChange={(e) => setInteriorGalleryFiles([...interiorGalleryFiles, ...Array.from(e.target.files || [])])} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-sky-200 rounded-full flex items-center justify-center text-sky-600">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Drop files here or click to upload.</p>
                          <p className="text-xs text-slate-500">Upload up to 10 files</p>
                        </div>
                      </div>
                    </div>
                    {/* Previews */}
                    <div className="flex gap-4 mt-4 flex-wrap">
                       {existingInteriorGallery.map((url, i) => (
                         <div key={i} className="w-32 h-32 rounded-xl overflow-hidden border border-slate-200 shadow-sm relative group">
                            <img src={`http://localhost:8002${url}`} className="w-full h-full object-cover" alt="" />
                            <button type="button" onClick={() => setExistingInteriorGallery(existingInteriorGallery.filter(u => u !== url))} className="absolute top-1 right-1 bg-white rounded-full p-1 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                         </div>
                       ))}
                       {interiorGalleryFiles.map((file, i) => (
                         <div key={i} className="w-32 h-32 rounded-xl overflow-hidden border border-teal-200 shadow-sm relative group">
                            <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" alt="" />
                         </div>
                       ))}
                    </div>
                  </div>

                  {/* Exterior Gallery */}
                  <div>
                    <label className="text-sm font-bold text-slate-700 block mb-2">Exterior Gallery</label>
                    <p className="text-xs font-semibold text-slate-800 mb-2">Upload Images To The Gallery</p>
                    <div className="border-2 border-dashed border-sky-300 rounded-xl p-8 flex flex-col items-center justify-center bg-sky-50 relative cursor-pointer hover:bg-sky-100 transition-all">
                      <input type="file" multiple accept="image/*" onChange={(e) => setExteriorGalleryFiles([...exteriorGalleryFiles, ...Array.from(e.target.files || [])])} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-sky-200 rounded-full flex items-center justify-center text-sky-600">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">Drop files here or click to upload.</p>
                          <p className="text-xs text-slate-500">Upload up to 10 files</p>
                        </div>
                      </div>
                    </div>
                    {/* Previews */}
                    <div className="flex gap-4 mt-4 flex-wrap">
                       {existingExteriorGallery.map((url, i) => (
                         <div key={i} className="w-32 h-32 rounded-xl overflow-hidden border border-slate-200 shadow-sm relative group">
                            <img src={`http://localhost:8002${url}`} className="w-full h-full object-cover" alt="" />
                            <button type="button" onClick={() => setExistingExteriorGallery(existingExteriorGallery.filter(u => u !== url))} className="absolute top-1 right-1 bg-white rounded-full p-1 text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                         </div>
                       ))}
                       {exteriorGalleryFiles.map((file, i) => (
                         <div key={i} className="w-32 h-32 rounded-xl overflow-hidden border border-teal-200 shadow-sm relative group">
                            <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" alt="" />
                         </div>
                       ))}
                    </div>
                  </div>

                </div>
              </div>
            </form>
          ) : activeTab === "SEO" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6">Meta Details</h3>
                <div className="space-y-6">
                  
                  <div className="grid grid-cols-4 gap-6 items-start">
                    <label className="text-sm font-bold text-slate-700 mt-2">Meta Title</label>
                    <div className="col-span-3">
                      <textarea name="meta_title" value={formData.meta_title} onChange={handleChange} rows={3} className={inputClass} placeholder="Meta Title"></textarea>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-6 items-start">
                    <label className="text-sm font-bold text-slate-700 mt-2">Meta Description</label>
                    <div className="col-span-3">
                      <textarea name="meta_description" value={formData.meta_description} onChange={handleChange} rows={4} className={inputClass} placeholder="Meta Description"></textarea>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-6 items-center">
                    <label className="text-sm font-bold text-slate-700">Keywords</label>
                    <div className="col-span-3">
                      <input type="text" name="keywords" value={formData.keywords} onChange={handleChange} className={inputClass} placeholder="Keywords" />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-6 items-center">
                    <label className="text-sm font-bold text-slate-700">Heading 1</label>
                    <div className="col-span-3">
                      <input type="text" name="heading_1" value={formData.heading_1} onChange={handleChange} className={inputClass} placeholder="Heading 1" />
                    </div>
                  </div>

                </div>
              </div>
            </form>
          ) : activeTab === "Nearby Places" ? (
            <form id="project-form" onSubmit={handleSubmit} className="space-y-12 max-w-5xl">
              {nearbyPlaces.map((category, catIndex) => (
                <div key={catIndex}>
                  <h3 className="text-lg font-bold text-slate-800 mb-6">{category.title === "Nearby Places" ? "Nearby Places" : category.title === "Supermarkets & Mini Marts" ? "Nearby Shops & Outlets" : ""} {category.title !== "Nearby Places" && category.title !== "Supermarkets & Mini Marts" ? category.title : category.title === "Supermarkets & Mini Marts" ? <span className="block text-sm mt-4">Supermarkets & Mini Marts</span> : ""}</h3>
                  <div className="space-y-8">
                    {category.items.map((item: any, itemIndex: number) => (
                      <div key={itemIndex} className="grid grid-cols-4 gap-6 items-start pb-6 border-b border-slate-100 last:border-0 last:pb-0 relative group">
                        <label className="text-sm font-bold text-slate-700 mt-2">Place Image</label>
                        <div className="col-span-3 space-y-4">
                          <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center relative cursor-pointer hover:border-teal-400 hover:bg-teal-50 transition-all overflow-hidden group/img">
                             <input type="file" accept="image/*" onChange={(e) => handleNearbyPlaceChange(catIndex, itemIndex, "image", e.target.files?.[0])} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                             {item.image || item.existingImage ? (
                               <img src={item.image ? URL.createObjectURL(item.image) : `http://localhost:8002${item.existingImage}`} className="w-full h-full object-cover" alt="" />
                             ) : (
                               <svg className="w-8 h-8 text-slate-400 group-hover/img:text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                             )}
                             <div className="absolute top-1 right-1 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none">
                               <svg className="w-3 h-3 text-slate-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                             </div>
                          </div>
                          <p className="text-xs text-slate-400 font-medium">Allowed file types: png, jpg, jpeg, svg.</p>

                          <div className="grid grid-cols-4 gap-4 items-center mt-6">
                            <label className="text-sm font-semibold text-slate-700">Place Name:</label>
                            <div className="col-span-3">
                              <input type="text" value={item.name} onChange={(e) => handleNearbyPlaceChange(catIndex, itemIndex, "name", e.target.value)} className={inputClass} placeholder="Enter Place Name" />
                            </div>
                          </div>

                          {category.type === "minutes" ? (
                            <div className="grid grid-cols-4 gap-4 items-center">
                              <label className="text-sm font-semibold text-slate-700">minutes:</label>
                              <div className="col-span-3">
                                <input type="text" value={item.minutes} onChange={(e) => handleNearbyPlaceChange(catIndex, itemIndex, "minutes", e.target.value)} className={inputClass} placeholder="Enter Minutes" />
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <label className="text-sm font-semibold text-slate-700">Kilometer:</label>
                                <div className="col-span-3">
                                  <input type="text" value={item.kilometer} onChange={(e) => handleNearbyPlaceChange(catIndex, itemIndex, "kilometer", e.target.value)} className={inputClass} placeholder="Enter Kilometer" />
                                </div>
                              </div>
                              <div className="grid grid-cols-4 gap-4 items-center">
                                <label className="text-sm font-semibold text-slate-700">Location:</label>
                                <div className="col-span-3">
                                  <input type="text" value={item.location} onChange={(e) => handleNearbyPlaceChange(catIndex, itemIndex, "location", e.target.value)} className={inputClass} placeholder="Enter Location" />
                                </div>
                              </div>
                            </>
                          )}
                          
                          {itemIndex > 0 && (
                            <div className="flex justify-end pt-2">
                              <button type="button" onClick={() => removeNearbyPlaceItem(catIndex, itemIndex)} className="text-xs font-bold text-rose-500 bg-rose-50 px-3 py-1.5 rounded-lg flex items-center space-x-1 hover:bg-rose-100 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    
                    <div>
                      <button type="button" onClick={() => addNearbyPlaceItem(catIndex)} className="inline-flex items-center space-x-2 text-sm font-semibold text-sky-600 bg-sky-50 px-4 py-2.5 rounded-xl hover:bg-sky-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-slate-400 space-y-4">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border-2 border-dashed border-slate-200">
                <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <p className="font-medium tracking-wide">The <span className="text-teal-600 font-bold">{activeTab}</span> configuration tab will be implemented here.</p>
            </div>
          )}

          {/* Save Button Footer */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
             <button form="project-form" type="submit" disabled={loading} className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-teal-500/20 transition-all duration-300 disabled:opacity-50 disabled:shadow-none flex items-center space-x-2">
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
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
