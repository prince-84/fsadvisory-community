"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import "suneditor/dist/css/suneditor.min.css";

const SunEditor = dynamic(() => import("suneditor-react"), { ssr: false });
import FeaturedProjectsDragDrop from "@/components/FeaturedProjectsDragDrop";

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [formData, setFormData] = useState({
    domain_id: "",
    title: "",
    slug: "",
    content: "",
    seo_title: "",
    seo_description: "",
    cover_image: null as File | string | null,
    location_image: null as File | string | null,
    agent_image: null as File | string | null,
    agent_stat1_icon: null as File | string | null,
    agent_stat2_icon: null as File | string | null,
    agent_stat3_icon: null as File | string | null,
    agent_stat4_icon: null as File | string | null,
    meta_data: {
      tagline: "",
      heading: "",
      subtitle: "",
      whatsapp_text: "",
      whatsapp_link: "",
      download_text: "",
      download_link: "",
      badges: "",
      featured_tagline: "",
      featured_heading: "",
      featured_link_text: "",
      featured_link_url: "",
      offplan_tagline: "",
      offplan_heading: "",
      offplan_link_text: "",
      offplan_link_url: "",
      stats_tagline: "",
      stats_heading: "",
      stats_chart_title: "",
      stats_chart_points: "",
      stats_box1_title: "",
      stats_box1_sub: "",
      stats_box2_title: "",
      stats_box2_sub: "",
      stats_box3_title: "",
      stats_box3_sub: "",
      stats_bullets: "",
      stats_btn_text: "",
      stats_btn_url: "",
      location_tagline: "",
      location_heading: "",
      location_info_title: "",
      location_info_desc: "",
      location_pins: [] as { title: string, price: string, top: string, left: string, align: string }[],
      location_bullets: [] as { text: string }[],
      agent_tagline: "",
      agent_name: "",
      agent_role: "",
      agent_description: "",
      agent_btn_text: "",
      agent_btn_url: "",
      agent_stat1_value: "",
      agent_stat1_label: "",
      agent_stat2_value: "",
      agent_stat2_label: "",
      agent_stat3_value: "",
      agent_stat3_label: "",
      agent_stat4_value: "",
      agent_stat4_label: "",
    } as any
  });
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [domains, setDomains] = useState<any[]>([]);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [locationImagePreview, setLocationImagePreview] = useState<string | null>(null);
  const [agentImagePreview, setAgentImagePreview] = useState<string | null>(null);
  const [agentStat1Preview, setAgentStat1Preview] = useState<string | null>(null);
  const [agentStat2Preview, setAgentStat2Preview] = useState<string | null>(null);
  const [agentStat3Preview, setAgentStat3Preview] = useState<string | null>(null);
  const [agentStat4Preview, setAgentStat4Preview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    Promise.all([
      fetch(`http://localhost:8002/api/cms/pages/${id}`).then(res => res.json()),
      fetch(`http://localhost:8002/api/cms/domains`).then(res => res.json())
    ])
      .then(([pageData, domainsData]) => {
        setDomains(domainsData);
        setFormData({ 
          domain_id: pageData.domain_id || "",
          title: pageData.title || "", 
          slug: pageData.slug || "", 
          content: pageData.content || "",
          seo_title: pageData.seo_title || "",
          seo_description: pageData.seo_description || "",
          cover_image: pageData.meta_data?.cover_image || null,
          location_image: pageData.meta_data?.location_image || null,
          agent_image: pageData.meta_data?.agent_image || null,
          agent_stat1_icon: pageData.meta_data?.agent_stat1_icon || null,
          agent_stat2_icon: pageData.meta_data?.agent_stat2_icon || null,
          agent_stat3_icon: pageData.meta_data?.agent_stat3_icon || null,
          agent_stat4_icon: pageData.meta_data?.agent_stat4_icon || null,
          meta_data: pageData.meta_data || {
            tagline: "",
            heading: "",
            subtitle: "",
            whatsapp_text: "",
            whatsapp_link: "",
            download_text: "",
            download_link: "",
            badges: "",
            featured_tagline: "",
            featured_heading: "",
            featured_link_text: "",
            featured_link_url: "",
            offplan_tagline: "",
            offplan_heading: "",
            offplan_link_text: "",
            offplan_link_url: "",
            stats_tagline: "",
            stats_heading: "",
            stats_chart_title: "",
            stats_chart_points: "",
            stats_box1_title: "",
            stats_box1_sub: "",
            stats_box2_title: "",
            stats_box2_sub: "",
            stats_box3_title: "",
            stats_box3_sub: "",
            stats_bullets: "",
            stats_btn_text: "",
            stats_btn_url: "",
            location_tagline: "",
            location_heading: "",
            location_info_title: "",
            location_info_desc: "",
            location_pins: [],
            location_bullets: [],
            agent_tagline: "",
            agent_name: "",
            agent_role: "",
            agent_description: "",
            agent_btn_text: "",
            agent_btn_url: "",
            agent_stat1_value: "",
            agent_stat1_label: "",
            agent_stat2_value: "",
            agent_stat2_label: "",
            agent_stat3_value: "",
            agent_stat3_label: "",
            agent_stat4_value: "",
            agent_stat4_label: "",
            testimonials_tagline: "",
            testimonials_heading: "",
            testimonials_list: [],
          }
        });
        setFetching(false);
      })
      .catch(() => {
        setError("Failed to load page data");
        setFetching(false);
      });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "title") {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      setFormData(prev => ({ ...prev, title: value, slug }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleMetaChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      meta_data: {
        ...(prev.meta_data || {}),
        [name]: value
      }
    }));
  };

  const handleAddPin = () => {
    setFormData(prev => ({ ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: [...((prev.meta_data || {}).location_pins || []), { title: '', price: '', top: '50', left: '50', align: 'left' }] } }));
  };
  const handleRemovePin = (index: number) => {
    setFormData(prev => ({ ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: ((prev.meta_data || {}).location_pins || []).filter((_: any, i: number) => i !== index) } }));
  };
  const handlePinChange = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const newPins = [...((prev.meta_data || {}).location_pins || [])];
      newPins[index] = { ...newPins[index], [field]: value };
      return { ...prev, meta_data: { ...(prev.meta_data || {}), location_pins: newPins } };
    });
  };

  const handleAddBullet = () => {
    const newBullets = [...(formData.meta_data.location_bullets || []), { text: '' }];
    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_bullets: newBullets } });
  };
  const handleRemoveBullet = (index: number) => {
    const newBullets = (formData.meta_data.location_bullets || []).filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_bullets: newBullets } });
  };
  const handleBulletChange = (index: number, value: string) => {
    const newBullets = [...(formData.meta_data.location_bullets || [])];
    newBullets[index] = { ...newBullets[index], text: value };
    setFormData({ ...formData, meta_data: { ...formData.meta_data, location_bullets: newBullets } });
  };

  const handleAddTestimonial = () => {
    const newTestimonials = [...(formData.meta_data.testimonials_list || []), { text: '', name: '', location: '', stars: 5 }];
    setFormData({ ...formData, meta_data: { ...formData.meta_data, testimonials_list: newTestimonials } });
  };
  const handleRemoveTestimonial = (index: number) => {
    const newTestimonials = (formData.meta_data.testimonials_list || []).filter((_: any, i: number) => i !== index);
    setFormData({ ...formData, meta_data: { ...formData.meta_data, testimonials_list: newTestimonials } });
  };
  const handleTestimonialChange = (index: number, field: string, value: string | number) => {
    const newTestimonials = [...(formData.meta_data.testimonials_list || [])];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    setFormData({ ...formData, meta_data: { ...formData.meta_data, testimonials_list: newTestimonials } });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData({ ...formData, [e.target.name]: file });
      if (e.target.name === 'cover_image') {
        if (coverPreview) URL.revokeObjectURL(coverPreview);
        setCoverPreview(URL.createObjectURL(file));
      } else if (e.target.name === 'location_image') {
        if (locationImagePreview) URL.revokeObjectURL(locationImagePreview);
        setLocationImagePreview(URL.createObjectURL(file));
      } else if (e.target.name === 'agent_image') {
        if (agentImagePreview) URL.revokeObjectURL(agentImagePreview);
        setAgentImagePreview(URL.createObjectURL(file));
      } else if (e.target.name === 'agent_stat1_icon') {
        if (agentStat1Preview) URL.revokeObjectURL(agentStat1Preview);
        setAgentStat1Preview(URL.createObjectURL(file));
      } else if (e.target.name === 'agent_stat2_icon') {
        if (agentStat2Preview) URL.revokeObjectURL(agentStat2Preview);
        setAgentStat2Preview(URL.createObjectURL(file));
      } else if (e.target.name === 'agent_stat3_icon') {
        if (agentStat3Preview) URL.revokeObjectURL(agentStat3Preview);
        setAgentStat3Preview(URL.createObjectURL(file));
      } else if (e.target.name === 'agent_stat4_icon') {
        if (agentStat4Preview) URL.revokeObjectURL(agentStat4Preview);
        setAgentStat4Preview(URL.createObjectURL(file));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");

    try {
      const form = new FormData();
      form.append("domain_id", formData.domain_id);
      form.append("title", formData.title);
      form.append("slug", formData.slug);
      form.append("content", formData.content);
      form.append("seo_title", formData.seo_title);
      form.append("seo_description", formData.seo_description);
      form.append("meta_data", JSON.stringify(formData.meta_data));
      if (formData.cover_image instanceof File) {
        form.append("cover_image", formData.cover_image);
      }
      if (formData.location_image instanceof File) {
        form.append("location_image", formData.location_image);
      }
      if (formData.agent_image instanceof File) {
        form.append("agent_image", formData.agent_image);
      }
      if (formData.agent_stat1_icon instanceof File) {
        form.append("agent_stat1_icon", formData.agent_stat1_icon);
      }
      if (formData.agent_stat2_icon instanceof File) {
        form.append("agent_stat2_icon", formData.agent_stat2_icon);
      }
      if (formData.agent_stat3_icon instanceof File) {
        form.append("agent_stat3_icon", formData.agent_stat3_icon);
      }
      if (formData.agent_stat4_icon instanceof File) {
        form.append("agent_stat4_icon", formData.agent_stat4_icon);
      }
      form.append("_method", "PUT");

      const res = await fetch(`http://localhost:8002/api/cms/pages/${id}`, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: form,
      });

      if (!res.ok) throw new Error("Failed to update page");

      const Swal = (await import('sweetalert2')).default;
      await Swal.fire('Updated!', 'Page updated successfully.', 'success');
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

  if (fetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const isHomePage = formData.slug === 'home-page' || formData.slug === 'home';

  return (
    <div className="w-full">
      <div className="flex items-center mb-6 space-x-4 shrink-0">
        <Link href="/pages" className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm text-gray-500 hover:text-teal-600 hover:border-teal-200 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </Link>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Edit Page</h2>
          <p className="text-sm text-slate-500 font-medium">Update page content and SEO</p>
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
              <div className="px-6 py-4 border-b border-gray-100 bg-slate-50/50 flex justify-between items-center">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Page Information</h3>
                {isHomePage && <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-bold">Home Page Editor</span>}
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
                      readOnly={isHomePage}
                      className={inputClass + (isHomePage ? " bg-slate-100 opacity-70" : "")}
                    />
                    {isHomePage && <p className="text-[10px] text-slate-400 mt-1">Slug cannot be changed for the home page.</p>}
                  </div>
                </div>
              </div>
            </div>

            {isHomePage && (
              <div className="bg-white rounded-2xl shadow-sm border border-teal-200 overflow-hidden ring-1 ring-teal-500/10">
                <div className="px-6 py-4 border-b border-teal-100 bg-gradient-to-r from-teal-50 to-blue-50">
                  <h3 className="text-sm font-bold text-teal-800 uppercase tracking-wider">Home Page Sections</h3>
                </div>
                
                <div className="border-b border-gray-200 bg-slate-50/50">
                  <nav className="flex overflow-x-auto" aria-label="Tabs">
                    {[
                      { id: 'hero', label: 'Hero' },
                      { id: 'featured', label: 'Featured Properties' },
                      { id: 'offplan', label: 'Off-Plan' },
                      { id: 'stats', label: 'Statistics' },
                      { id: 'location', label: 'Location' },
                      { id: 'agent', label: 'Agent' },
                      { id: 'newsletter', label: 'Newsletter' },
                      { id: 'testimonials', label: 'Testimonials' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={(e) => { e.preventDefault(); setActiveTab(tab.id); }}
                        className={`whitespace-nowrap py-4 px-6 border-b-2 font-medium text-sm transition-colors ${
                          activeTab === tab.id
                            ? 'border-teal-500 text-teal-600 bg-white'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-slate-50'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </nav>
                </div>
                
                <div className="p-6 space-y-6">
                  {activeTab === 'hero' && (
                    <>
                      <div className="grid grid-cols-3 gap-6 items-start">
                    <label className="text-xs font-bold text-slate-700 mt-2">Cover Image</label>
                    <div className="col-span-2">
                      <div className="relative w-full max-w-2xl border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors group cursor-pointer overflow-hidden">
                        <input 
                          type="file" 
                          name="cover_image"
                          onChange={handleFileChange}
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        {(coverPreview || (typeof formData.cover_image === 'string' && formData.cover_image)) ? (
                          <>
                            <img 
                              src={coverPreview || `http://localhost:8002${formData.cover_image}`} 
                              alt="Cover Preview" 
                              className="w-full h-auto object-cover max-h-[400px]" 
                            />
                            <div className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md z-20 pointer-events-none">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-16">
                            <svg className="w-10 h-10 text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                            <p className="text-sm font-medium text-slate-600">Click to upload Cover Image</p>
                            <p className="text-xs text-slate-400 mt-1">Allowed file types: png, jpg, jpeg</p>
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-2">Allowed file types: png, jpg, jpeg.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 items-center">
                    <label className="text-xs font-bold text-slate-700">Tag line</label>
                    <div className="col-span-2">
                      <input 
                        type="text" 
                        name="tagline"
                        value={formData.meta_data?.tagline || ""} 
                        onChange={handleMetaChange}
                        placeholder="e.g. YOUR FUTURE ADDRESS IN DUBAI"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 items-start">
                    <label className="text-xs font-bold text-slate-700 mt-3">Heading</label>
                    <div className="col-span-2">
                      <SunEditor
                        setContents={formData.meta_data?.heading || ""}
                        onChange={(content) => {
                          setFormData(prev => ({
                            ...prev,
                            meta_data: { ...(prev.meta_data || {}), heading: content }
                          }));
                        }}
                        setOptions={{
                          buttonList: [
                            ["font", "fontSize", "formatBlock"],
                            ["bold", "underline", "italic", "strike"],
                            ["fontColor", "hiliteColor", "textStyle"],
                            ["removeFormat"],
                            ["outdent", "indent"],
                            ["align", "horizontalRule", "list", "lineHeight"],
                            ["link", "image", "video"],
                            ["fullScreen", "showBlocks", "codeView"]
                          ],
                          defaultStyle: "font-family: inherit; font-size: 14px;",
                          minHeight: "150px"
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 items-start">
                    <label className="text-xs font-bold text-slate-700 mt-3">Sub Title</label>
                    <div className="col-span-2">
                      <SunEditor
                        setContents={formData.meta_data?.subtitle || ""}
                        onChange={(content) => {
                          setFormData(prev => ({
                            ...prev,
                            meta_data: { ...(prev.meta_data || {}), subtitle: content }
                          }));
                        }}
                        setOptions={{
                          buttonList: [
                            ["font", "fontSize", "formatBlock"],
                            ["bold", "underline", "italic", "strike"],
                            ["fontColor", "hiliteColor", "textStyle"],
                            ["removeFormat"],
                            ["outdent", "indent"],
                            ["align", "horizontalRule", "list", "lineHeight"],
                            ["link", "image", "video"],
                            ["fullScreen", "showBlocks", "codeView"]
                          ],
                          defaultStyle: "font-family: inherit; font-size: 14px;",
                          minHeight: "150px"
                        }}
                      />
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-2">WhatsApp Button Text</label>
                      <input 
                        type="text" 
                        name="whatsapp_text"
                        value={formData.meta_data?.whatsapp_text || ""} 
                        onChange={handleMetaChange}
                        placeholder="e.g. Get Available Units on WhatsApp"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-2">WhatsApp Link</label>
                      <input 
                        type="text" 
                        name="whatsapp_link"
                        value={formData.meta_data?.whatsapp_link || ""} 
                        onChange={handleMetaChange}
                        placeholder="https://wa.me/..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-2">Download Report Text</label>
                      <input 
                        type="text" 
                        name="download_text"
                        value={formData.meta_data?.download_text || ""} 
                        onChange={handleMetaChange}
                        placeholder="e.g. Download Investment Report"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-2">Download Report Link</label>
                      <input 
                        type="text" 
                        name="download_link"
                        value={formData.meta_data?.download_link || ""} 
                        onChange={handleMetaChange}
                        placeholder="URL to PDF"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  <div className="grid grid-cols-3 gap-6 items-start">
                    <label className="text-xs font-bold text-slate-700 mt-3">Feature Badges</label>
                    <div className="col-span-2">
                      <input 
                        type="text" 
                        name="badges"
                        value={formData.meta_data?.badges || ""} 
                        onChange={handleMetaChange}
                        placeholder="e.g. Verified Listings, Direct Access, No Spam"
                        className={inputClass}
                      />
                      <p className="text-[10px] text-slate-400 mt-2">Separate multiple badges with commas.</p>
                    </div>
                  </div>
                    </>
                  )}

                  {activeTab === 'featured' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Tag Line</label>
                          <input 
                            type="text" 
                            name="featured_tagline"
                            value={formData.meta_data?.featured_tagline || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. FEATURED PROPERTIES"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Heading</label>
                          <input 
                            type="text" 
                            name="featured_heading"
                            value={formData.meta_data?.featured_heading || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. Handpicked Opportunities in Creek Harbour"
                            className={inputClass}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Link Text</label>
                          <input 
                            type="text" 
                            name="featured_link_text"
                            value={formData.meta_data?.featured_link_text || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. View All Listings"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Link URL</label>
                          <input 
                            type="text" 
                            name="featured_link_url"
                            value={formData.meta_data?.featured_link_url || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. /listings"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div className="pt-2">
                        <h4 className="text-sm font-bold text-slate-800 mb-4">Select Featured Projects</h4>
                        <FeaturedProjectsDragDrop
                          domainId={formData.domain_id}
                          selectedProjectIds={formData.meta_data?.featured_projects || []}
                          onChange={(projectIds) => {
                            setFormData(prev => ({
                              ...prev,
                              meta_data: {
                                ...(prev.meta_data || {}),
                                featured_projects: projectIds
                              }
                            }));
                          }}
                          listTitle="Featured Projects"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === 'offplan' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Tag Line</label>
                          <input 
                            type="text" 
                            name="offplan_tagline"
                            value={formData.meta_data?.offplan_tagline || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. OFF-PLAN PROJECTS BY EMAAR"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Heading</label>
                          <input 
                            type="text" 
                            name="offplan_heading"
                            value={formData.meta_data?.offplan_heading || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. Upcoming Launches & Exclusive Access"
                            className={inputClass}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Link Text</label>
                          <input 
                            type="text" 
                            name="offplan_link_text"
                            value={formData.meta_data?.offplan_link_text || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. View All Projects"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Link URL</label>
                          <input 
                            type="text" 
                            name="offplan_link_url"
                            value={formData.meta_data?.offplan_link_url || ""} 
                            onChange={handleMetaChange}
                            placeholder="e.g. /off-plan"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div className="pt-2">
                        <h4 className="text-sm font-bold text-slate-800 mb-4">Select Off-Plan Projects</h4>
                        <FeaturedProjectsDragDrop
                          domainId={formData.domain_id}
                          selectedProjectIds={formData.meta_data?.offplan_projects || []}
                          onChange={(projectIds) => {
                            setFormData(prev => ({
                              ...prev,
                              meta_data: {
                                ...(prev.meta_data || {}),
                                offplan_projects: projectIds
                              }
                            }));
                          }}
                          propertyType="offplan"
                          listTitle="Selected Off-Plan Projects"
                        />
                      </div>
                    </div>
                  )}

                  {activeTab === 'stats' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Tag Line</label>
                          <input type="text" name="stats_tagline" value={formData.meta_data?.stats_tagline || ""} onChange={handleMetaChange} placeholder="e.g. MARKET INSIGHTS" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Heading</label>
                          <input type="text" name="stats_heading" value={formData.meta_data?.stats_heading || ""} onChange={handleMetaChange} placeholder="e.g. Why Investors Are Choosing Creek Harbour" className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Chart Title</label>
                          <input type="text" name="stats_chart_title" value={formData.meta_data?.stats_chart_title || ""} onChange={handleMetaChange} placeholder="e.g. Average Price Trend (AED)" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Chart Data Points (Year:Value, ...)</label>
                          <input type="text" name="stats_chart_points" value={formData.meta_data?.stats_chart_points || ""} onChange={handleMetaChange} placeholder="e.g. 2021:0.5M, 2022:1.5M, 2023:2.1M" className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="text-xs font-bold text-slate-800 uppercase">Stat Box 1</h4>
                          <input type="text" name="stats_box1_title" value={formData.meta_data?.stats_box1_title || ""} onChange={handleMetaChange} placeholder="Title (e.g. 15-25%)" className={inputClass} />
                          <input type="text" name="stats_box1_sub" value={formData.meta_data?.stats_box1_sub || ""} onChange={handleMetaChange} placeholder="Subtitle" className={inputClass} />
                        </div>
                        <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="text-xs font-bold text-slate-800 uppercase">Stat Box 2</h4>
                          <input type="text" name="stats_box2_title" value={formData.meta_data?.stats_box2_title || ""} onChange={handleMetaChange} placeholder="Title (e.g. High Yield)" className={inputClass} />
                          <input type="text" name="stats_box2_sub" value={formData.meta_data?.stats_box2_sub || ""} onChange={handleMetaChange} placeholder="Subtitle" className={inputClass} />
                        </div>
                        <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="text-xs font-bold text-slate-800 uppercase">Stat Box 3</h4>
                          <input type="text" name="stats_box3_title" value={formData.meta_data?.stats_box3_title || ""} onChange={handleMetaChange} placeholder="Title (e.g. Limited Supply)" className={inputClass} />
                          <input type="text" name="stats_box3_sub" value={formData.meta_data?.stats_box3_sub || ""} onChange={handleMetaChange} placeholder="Subtitle" className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />

                      <div className="grid grid-cols-2 gap-6 items-start">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Checklist Bullets (One per line)</label>
                          <textarea name="stats_bullets" value={formData.meta_data?.stats_bullets || ""} onChange={handleMetaChange} rows={5} placeholder="Strategic location...&#10;Emaar master development..." className={inputClass} />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <label className="text-xs font-bold text-slate-700 block mb-2">Button Text</label>
                            <input type="text" name="stats_btn_text" value={formData.meta_data?.stats_btn_text || ""} onChange={handleMetaChange} placeholder="e.g. Download Report" className={inputClass} />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-700 block mb-2">Button URL</label>
                            <input type="text" name="stats_btn_url" value={formData.meta_data?.stats_btn_url || ""} onChange={handleMetaChange} placeholder="e.g. /report.pdf" className={inputClass} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'location' && (
                    <div className="p-6 space-y-8 animate-in fade-in duration-300">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Section Tagline</label>
                          <input type="text" name="location_tagline" value={formData.meta_data?.location_tagline || ""} onChange={handleMetaChange} placeholder="e.g. Explore Creek Harbour" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Section Heading</label>
                          <input type="text" name="location_heading" value={formData.meta_data?.location_heading || ""} onChange={handleMetaChange} placeholder="e.g. Find Your Ideal Location" className={inputClass} />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Info Title</label>
                          <input type="text" name="location_info_title" value={formData.meta_data?.location_info_title || ""} onChange={handleMetaChange} placeholder="e.g. Live, Invest & Thrive in Dubai's Future Landmark" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Info Description</label>
                          <textarea name="location_info_desc" value={formData.meta_data?.location_info_desc || ""} onChange={handleMetaChange} rows={3} className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-2">Map Background Image</label>
                        <div className="flex items-center space-x-4">
                          <div className="shrink-0">
                            {locationImagePreview || formData.meta_data?.location_image ? (
                              <img src={locationImagePreview || (typeof formData.meta_data.location_image === 'string' ? formData.meta_data.location_image : '')} alt="Location Map" className="h-24 w-40 object-cover rounded-xl border border-gray-200" />
                            ) : (
                              <div className="h-24 w-40 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <input 
                              type="file" 
                              name="location_image"
                              onChange={handleFileChange}
                              className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer"
                              accept="image/*"
                            />
                            <p className="mt-2 text-[11px] text-slate-500 font-medium">Map background image. 1200x800px recommended.</p>
                          </div>
                        </div>
                      </div>

                      <hr className="border-slate-100" />

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <label className="text-xs font-bold text-slate-700 block">Location Pins</label>
                          <button type="button" onClick={handleAddPin} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold hover:bg-teal-100">+ Add Pin</button>
                        </div>
                        <div className="space-y-4">
                          {(formData.meta_data?.location_pins || []).map((pin: any, index: number) => (
                            <div key={index} className="flex gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                              <input type="text" value={pin.title} onChange={(e) => handlePinChange(index, 'title', e.target.value)} placeholder="Title" className={inputClass} />
                              <input type="text" value={pin.price} onChange={(e) => handlePinChange(index, 'price', e.target.value)} placeholder="Price text" className={inputClass} />
                              <input type="number" value={pin.top} onChange={(e) => handlePinChange(index, 'top', e.target.value)} placeholder="Top %" className={inputClass + " w-24"} />
                              <input type="number" value={pin.left} onChange={(e) => handlePinChange(index, 'left', e.target.value)} placeholder="Left %" className={inputClass + " w-24"} />
                              <select value={pin.align} onChange={(e) => handlePinChange(index, 'align', e.target.value)} className={inputClass + " w-32"}>
                                <option value="left">Left</option>
                                <option value="right">Right</option>
                              </select>
                              <button type="button" onClick={() => handleRemovePin(index)} className="text-rose-500 p-2 hover:bg-rose-50 rounded-lg">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <hr className="border-slate-100" />

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <label className="text-xs font-bold text-slate-700 block">Info Checklist Bullets</label>
                          <button type="button" onClick={handleAddBullet} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold hover:bg-teal-100">+ Add Bullet</button>
                        </div>
                        <div className="space-y-4">
                          {(formData.meta_data?.location_bullets || []).map((bullet: any, index: number) => (
                            <div key={index} className="flex gap-4 items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                              <input type="text" value={bullet.text} onChange={(e) => handleBulletChange(index, e.target.value)} placeholder="Bullet text" className={inputClass} />
                              <button type="button" onClick={() => handleRemoveBullet(index)} className="text-rose-500 p-2 hover:bg-rose-50 rounded-lg">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'agent' && (
                    <div className="p-6 space-y-8 animate-in fade-in duration-300">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Tag Line</label>
                          <input type="text" name="agent_tagline" value={formData.meta_data?.agent_tagline || ""} onChange={handleMetaChange} placeholder="e.g. YOUR ADVISOR" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Name / Heading</label>
                          <input type="text" name="agent_name" value={formData.meta_data?.agent_name || ""} onChange={handleMetaChange} placeholder="e.g. Hi, I'm Faraz Shafi" className={inputClass} />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Role</label>
                          <input type="text" name="agent_role" value={formData.meta_data?.agent_role || ""} onChange={handleMetaChange} placeholder="e.g. Dubai Creek Harbour Specialist" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Description</label>
                          <textarea name="agent_description" value={formData.meta_data?.agent_description || ""} onChange={handleMetaChange} rows={4} className={inputClass} placeholder="I specialize ONLY in Dubai Creek Harbour...&#10;Instead of selling properties..." />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Button Text</label>
                          <input type="text" name="agent_btn_text" value={formData.meta_data?.agent_btn_text || ""} onChange={handleMetaChange} placeholder="e.g. Talk to Me on WhatsApp" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Button URL</label>
                          <input type="text" name="agent_btn_url" value={formData.meta_data?.agent_btn_url || ""} onChange={handleMetaChange} placeholder="e.g. https://wa.me/..." className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-2">Agent Image</label>
                        <div className="flex items-center space-x-4">
                          <div className="shrink-0">
                            {agentImagePreview || formData.meta_data?.agent_image ? (
                              <img src={agentImagePreview || (typeof formData.meta_data.agent_image === 'string' ? formData.meta_data.agent_image : '')} alt="Agent Preview" className="h-24 w-20 object-cover rounded-xl border border-gray-200" />
                            ) : (
                              <div className="h-24 w-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                              </div>
                            )}
                          </div>
                          <div className="flex-1">
                            <input type="file" name="agent_image" onChange={handleFileChange} className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer" accept="image/*" />
                          </div>
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Agent Stats (Max 4)</h4>

                      <div className="grid grid-cols-2 gap-6">
                        {/* Stat 1 */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                          <h5 className="text-xs font-bold text-slate-700">Stat 1</h5>
                          <input type="text" name="agent_stat1_value" value={formData.meta_data?.agent_stat1_value || ""} onChange={handleMetaChange} placeholder="Value (e.g. 100+)" className={inputClass} />
                          <input type="text" name="agent_stat1_label" value={formData.meta_data?.agent_stat1_label || ""} onChange={handleMetaChange} placeholder="Label (e.g. Happy Investors)" className={inputClass} />
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Upload Icon</label>
                            <input type="file" name="agent_stat1_icon" onChange={handleFileChange} className="text-xs w-full" accept="image/*" />
                            {(agentStat1Preview || formData.meta_data?.agent_stat1_icon) && (
                              <img src={agentStat1Preview || (typeof formData.meta_data.agent_stat1_icon === 'string' ? formData.meta_data.agent_stat1_icon : '')} className="h-8 w-8 object-contain mt-2 bg-white rounded p-1 border" />
                            )}
                          </div>
                        </div>
                        {/* Stat 2 */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                          <h5 className="text-xs font-bold text-slate-700">Stat 2</h5>
                          <input type="text" name="agent_stat2_value" value={formData.meta_data?.agent_stat2_value || ""} onChange={handleMetaChange} placeholder="Value" className={inputClass} />
                          <input type="text" name="agent_stat2_label" value={formData.meta_data?.agent_stat2_label || ""} onChange={handleMetaChange} placeholder="Label" className={inputClass} />
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Upload Icon</label>
                            <input type="file" name="agent_stat2_icon" onChange={handleFileChange} className="text-xs w-full" accept="image/*" />
                            {(agentStat2Preview || formData.meta_data?.agent_stat2_icon) && (
                              <img src={agentStat2Preview || (typeof formData.meta_data.agent_stat2_icon === 'string' ? formData.meta_data.agent_stat2_icon : '')} className="h-8 w-8 object-contain mt-2 bg-white rounded p-1 border" />
                            )}
                          </div>
                        </div>
                        {/* Stat 3 */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                          <h5 className="text-xs font-bold text-slate-700">Stat 3</h5>
                          <input type="text" name="agent_stat3_value" value={formData.meta_data?.agent_stat3_value || ""} onChange={handleMetaChange} placeholder="Value" className={inputClass} />
                          <input type="text" name="agent_stat3_label" value={formData.meta_data?.agent_stat3_label || ""} onChange={handleMetaChange} placeholder="Label" className={inputClass} />
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Upload Icon</label>
                            <input type="file" name="agent_stat3_icon" onChange={handleFileChange} className="text-xs w-full" accept="image/*" />
                            {(agentStat3Preview || formData.meta_data?.agent_stat3_icon) && (
                              <img src={agentStat3Preview || (typeof formData.meta_data.agent_stat3_icon === 'string' ? formData.meta_data.agent_stat3_icon : '')} className="h-8 w-8 object-contain mt-2 bg-white rounded p-1 border" />
                            )}
                          </div>
                        </div>
                        {/* Stat 4 */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                          <h5 className="text-xs font-bold text-slate-700">Stat 4</h5>
                          <input type="text" name="agent_stat4_value" value={formData.meta_data?.agent_stat4_value || ""} onChange={handleMetaChange} placeholder="Value" className={inputClass} />
                          <input type="text" name="agent_stat4_label" value={formData.meta_data?.agent_stat4_label || ""} onChange={handleMetaChange} placeholder="Label" className={inputClass} />
                          <div>
                            <label className="text-xs text-slate-500 block mb-1">Upload Icon</label>
                            <input type="file" name="agent_stat4_icon" onChange={handleFileChange} className="text-xs w-full" accept="image/*" />
                            {(agentStat4Preview || formData.meta_data?.agent_stat4_icon) && (
                              <img src={agentStat4Preview || (typeof formData.meta_data.agent_stat4_icon === 'string' ? formData.meta_data.agent_stat4_icon : '')} className="h-8 w-8 object-contain mt-2 bg-white rounded p-1 border" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'testimonials' && (
                    <div className="p-6 space-y-8 animate-in fade-in duration-300">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Tag Line</label>
                          <input type="text" name="testimonials_tagline" value={formData.meta_data?.testimonials_tagline || ""} onChange={handleMetaChange} placeholder="e.g. WHAT OUR CLIENTS SAY" className={inputClass} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-2">Heading</label>
                          <input type="text" name="testimonials_heading" value={formData.meta_data?.testimonials_heading || ""} onChange={handleMetaChange} placeholder="e.g. Client Testimonials" className={inputClass} />
                        </div>
                      </div>

                      <hr className="border-slate-100" />
                      
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Testimonials List</h4>
                          <button type="button" onClick={handleAddTestimonial} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold hover:bg-teal-100">+ Add Testimonial</button>
                        </div>
                        
                        <div className="space-y-6">
                          {(formData.meta_data?.testimonials_list || []).map((t: any, index: number) => (
                            <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-100 relative">
                              <button type="button" onClick={() => handleRemoveTestimonial(index)} className="absolute top-4 right-4 text-rose-500 p-2 hover:bg-rose-50 rounded-lg">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                              
                              <div className="grid grid-cols-2 gap-6 mb-4 pr-12">
                                <div>
                                  <label className="text-xs font-bold text-slate-700 block mb-2">Client Name</label>
                                  <input type="text" value={t.name || ""} onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)} placeholder="e.g. Adeel Khan" className={inputClass} />
                                </div>
                                <div>
                                  <label className="text-xs font-bold text-slate-700 block mb-2">Location / Subtitle</label>
                                  <input type="text" value={t.location || ""} onChange={(e) => handleTestimonialChange(index, 'location', e.target.value)} placeholder="e.g. Lahore, Pakistan" className={inputClass} />
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-12 gap-6 items-start">
                                <div className="col-span-9">
                                  <label className="text-xs font-bold text-slate-700 block mb-2">Review Text</label>
                                  <textarea value={t.text || ""} onChange={(e) => handleTestimonialChange(index, 'text', e.target.value)} rows={3} placeholder="Testimonial content..." className={inputClass} />
                                </div>
                                <div className="col-span-3">
                                  <label className="text-xs font-bold text-slate-700 block mb-2">Stars (1-5)</label>
                                  <input type="number" min="1" max="5" value={t.stars || 5} onChange={(e) => handleTestimonialChange(index, 'stars', parseInt(e.target.value) || 5)} className={inputClass} />
                                </div>
                              </div>
                            </div>
                          ))}
                          
                          {(formData.meta_data?.testimonials_list || []).length === 0 && (
                             <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-xl">
                               No testimonials added yet.
                             </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab !== 'hero' && activeTab !== 'featured' && activeTab !== 'offplan' && activeTab !== 'stats' && activeTab !== 'location' && activeTab !== 'agent' && activeTab !== 'testimonials' && (
                     <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                       <svg className="w-12 h-12 mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                       <h4 className="text-lg font-semibold text-slate-700 mb-2">Configuration Available Soon</h4>
                       <p className="text-sm">Fields for the {activeTab} section will be added here.</p>
                     </div>
                  )}
                </div>
              </div>
            )}

            {!isHomePage && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-slate-50/50">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Page Body Content</h3>
                </div>
                <div className="p-6">
                  <textarea 
                    name="content"
                    rows={12}
                    value={formData.content} 
                    onChange={handleChange}
                    className={inputClass + " font-mono text-xs leading-relaxed"}
                    placeholder="HTML Content..."
                  />
                </div>
              </div>
            )}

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
                ) : "Update Page"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
