"use client";
import { useState } from "react";
import * as FaIcons from "react-icons/fa";

const iconNames = [
  "FaWifi", "FaSwimmer", "FaDumbbell", "FaCar", "FaCoffee", 
  "FaTree", "FaWater", "FaChild", "FaHotTub", "FaShieldAlt",
  "FaBicycle", "FaFire", "FaBook", "FaUtensils", "FaStore",
  "FaHospital", "FaGraduationCap", "FaPlane", "FaSubway", "FaBus",
  "FaConciergeBell", "FaSpa", "FaTableTennis", "FaBasketballBall", "FaFutbol",
  "FaUmbrellaBeach", "FaCocktail", "FaGamepad", "FaTv", "FaSnowflake"
];

interface IconPickerProps {
  selectedIcon: string;
  onSelect: (iconName: string) => void;
}

export default function IconPicker({ selectedIcon, onSelect }: IconPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const SelectedIconComponent = (FaIcons as any)[selectedIcon];

  return (
    <div className="relative">
      <div 
        className="w-full border border-slate-200 text-slate-700 rounded-xl p-3 text-sm bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-500 focus-within:border-teal-500 transition-all shadow-sm cursor-pointer flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-3">
          {SelectedIconComponent ? (
            <div className="p-2 bg-teal-100 text-teal-600 rounded-lg">
              <SelectedIconComponent className="w-5 h-5" />
            </div>
          ) : (
            <div className="p-2 bg-slate-200 text-slate-400 rounded-lg">
              <FaIcons.FaQuestion className="w-5 h-5" />
            </div>
          )}
          <span className="font-medium text-slate-600">
            {selectedIcon || "Select an Icon"}
          </span>
        </div>
        <FaIcons.FaChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-lg p-4 max-h-64 overflow-y-auto grid grid-cols-5 gap-3">
          {iconNames.map((iconName) => {
            const IconComponent = (FaIcons as any)[iconName];
            if (!IconComponent) return null;
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => {
                  onSelect(iconName);
                  setIsOpen(false);
                }}
                className={`p-3 flex flex-col items-center justify-center rounded-xl transition-all hover:bg-teal-50 hover:text-teal-600 border ${
                  selectedIcon === iconName ? "border-teal-500 bg-teal-50 text-teal-600 shadow-sm" : "border-transparent text-slate-500"
                }`}
                title={iconName}
              >
                <IconComponent className="w-6 h-6 mb-1" />
                <span className="text-[10px] truncate w-full text-center">{iconName.replace('Fa', '')}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  );
}
