"use client";

import { useState, useRef, useEffect } from "react";

interface MultiSelectProps {
  options: string[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

export default function MultiSelect({ options, selectedValues, onChange, placeholder = "Select options..." }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter(v => v !== option));
    } else {
      onChange([...selectedValues, option]);
    }
  };

  const removeOption = (e: React.MouseEvent, option: string) => {
    e.stopPropagation();
    onChange(selectedValues.filter(v => v !== option));
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        className="w-full min-h-[44px] border border-slate-200 bg-slate-50 hover:bg-white rounded-xl p-2.5 cursor-pointer flex flex-wrap gap-2 items-center focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500 focus-within:border-teal-500 transition-all shadow-sm"
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setSearchTerm("");
        }}
      >
        {selectedValues.length === 0 && (
          <span className="text-slate-400 text-sm ml-1 select-none">{placeholder}</span>
        )}
        
        {selectedValues.map(val => (
          <span 
            key={val} 
            className="flex items-center space-x-1.5 bg-slate-200/60 text-slate-700 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-300/50"
          >
            <button 
              type="button" 
              onClick={(e) => removeOption(e, val)}
              className="text-slate-400 hover:text-rose-500 transition-colors focus:outline-none"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <span>{val}</span>
          </span>
        ))}

        <div className="ml-auto text-slate-400 mr-1">
          <svg className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-20 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-64 flex flex-col ring-1 ring-black ring-opacity-5">
          <div className="p-2 border-b border-slate-100 shrink-0">
            <div className="relative">
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
              <input 
                type="text" 
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 text-sm border-none bg-slate-50 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
          <div className="overflow-y-auto py-1 flex-1">
            {options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 ? (
              <div className="px-4 py-3 text-sm text-slate-500 text-center">No options available</div>
            ) : (
              options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase())).map(option => {
                const isSelected = selectedValues.includes(option);
                return (
                  <div 
                    key={option}
                    onClick={() => toggleOption(option)}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition-colors flex justify-between items-center ${
                      isSelected ? 'text-teal-700 bg-teal-50 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && (
                      <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
