"use client";

import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Project {
  id: number;
  title: string;
  property_type: string;
  cover_image: string | null;
}

interface FeaturedProjectsDragDropProps {
  domainId: string;
  selectedProjectIds: number[];
  onChange: (projectIds: number[]) => void;
  propertyType?: string;
  listTitle?: string;
}

// Sortable Item Component
function SortableItem({ id, project, isOverlay, index, showPosition }: { id: string, project: Project, isOverlay?: boolean, index?: number, showPosition?: boolean }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 999 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`flex items-center gap-3 p-3 bg-white border rounded-xl shadow-sm cursor-grab active:cursor-grabbing hover:border-teal-400 transition-colors ${isOverlay ? 'shadow-xl scale-105 ring-2 ring-teal-500' : 'border-gray-200'}`}
    >
      {showPosition && index !== undefined && (
        <div className="w-6 h-6 flex items-center justify-center bg-teal-100 text-teal-700 font-bold text-xs rounded-full shrink-0">
          {index + 1}
        </div>
      )}
      {project.cover_image ? (
        <img src={project.cover_image.startsWith('http') ? project.cover_image : `http://localhost:8002${project.cover_image}`} alt={project.title} className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0" />
      ) : (
        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-slate-800 truncate">{project.title}</h4>
        <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{project.property_type}</p>
      </div>
      <div className="text-gray-400 shrink-0">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path></svg>
      </div>
    </div>
  );
}

import { useDroppable } from '@dnd-kit/core';

// Droppable Container Component
function DroppableContainer({ id, items, title, projectsMap }: { id: string, items: string[], title: string, projectsMap: Record<string, Project> }) {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div className="flex flex-col bg-slate-50 rounded-2xl border border-gray-200 p-4 h-[500px]">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">{title}</h3>
        <span className="bg-white text-slate-500 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm border border-gray-100">{items.length}</span>
      </div>
      
      <div ref={setNodeRef} className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        <SortableContext id={id} items={items} strategy={verticalListSortingStrategy}>
          {items.map((itemId, index) => (
            <SortableItem key={itemId} id={itemId} project={projectsMap[itemId]} index={index} showPosition={id === 'featured'} />
          ))}
          {items.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-gray-200 rounded-xl">
              <svg className="w-8 h-8 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path></svg>
              <span className="text-xs font-medium">Drag projects here</span>
            </div>
          )}
        </SortableContext>
      </div>
    </div>
  );
}

export default function FeaturedProjectsDragDrop({ domainId, selectedProjectIds, onChange, propertyType, listTitle }: FeaturedProjectsDragDropProps) {
  const [projectsMap, setProjectsMap] = useState<Record<string, Project>>({});
  const [loading, setLoading] = useState(true);
  const [availableIds, setAvailableIds] = useState<string[]>([]);
  const [featuredIds, setFeaturedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    if (!domainId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    let url = `http://localhost:8002/api/cms/projects?domain_id=${domainId}`;
    if (propertyType) {
      url += `&property_type=${propertyType}`;
    }
    fetch(url)
      .then(res => res.json())
      .then((data: Project[]) => {
        const map: Record<string, Project> = {};
        const available: string[] = [];
        const featured: string[] = [];
        
        // Convert IDs to strings for dnd-kit
        const selectedStrings = selectedProjectIds.map(String);
        
        data.forEach(p => {
          const idStr = String(p.id);
          map[idStr] = p;
          if (selectedStrings.includes(idStr)) {
            // Wait to add, to preserve order if possible
          } else {
            available.push(idStr);
          }
        });

        // Add selected in the order they were saved
        selectedStrings.forEach(idStr => {
          if (map[idStr]) featured.push(idStr);
        });

        setProjectsMap(map);
        setAvailableIds(available);
        setFeaturedIds(featured);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch projects", err);
        setLoading(false);
      });
  }, [domainId]); // removed selectedProjectIds to prevent refetch on drag

  if (!domainId) {
    return (
      <div className="bg-yellow-50 text-yellow-700 p-6 rounded-xl border border-yellow-200 text-sm font-medium">
        Please select a domain in the Page Information section first to load available projects.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveInAvailable = availableIds.includes(activeId);
    const isOverInAvailable = availableIds.includes(overId) || overId === 'available';
    
    if (isActiveInAvailable !== isOverInAvailable) {
      // Moving between lists
      if (isActiveInAvailable) {
        setAvailableIds((prev) => prev.filter(id => id !== activeId));
        setFeaturedIds((prev) => {
          const overIndex = prev.indexOf(overId);
          if (overIndex >= 0) {
            const newArray = [...prev];
            newArray.splice(overIndex, 0, activeId);
            return newArray;
          }
          return [...prev, activeId];
        });
      } else {
        setFeaturedIds((prev) => prev.filter(id => id !== activeId));
        setAvailableIds((prev) => {
          const overIndex = prev.indexOf(overId);
          if (overIndex >= 0) {
            const newArray = [...prev];
            newArray.splice(overIndex, 0, activeId);
            return newArray;
          }
          return [...prev, activeId];
        });
      }
    }
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    setActiveId(null);
    
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Check if reordering within the SAME list
    const isActiveInAvailable = availableIds.includes(activeId);
    const isOverInAvailable = availableIds.includes(overId);

    if (isActiveInAvailable && isOverInAvailable && activeId !== overId) {
      setAvailableIds((prev) => {
        const oldIndex = prev.indexOf(activeId);
        const newIndex = prev.indexOf(overId);
        return arrayMove(prev, oldIndex, newIndex);
      });
    } else if (!isActiveInAvailable && !isOverInAvailable && activeId !== overId) {
      const newFeatured = arrayMove(featuredIds, featuredIds.indexOf(activeId), featuredIds.indexOf(overId));
      setFeaturedIds(newFeatured);
      onChange(newFeatured.map(Number));
    } else if (!isActiveInAvailable && isOverInAvailable) {
      // Edge case: dropped from featured to available but dragOver didn't catch it
      const newFeatured = featuredIds.filter(id => id !== activeId);
      setFeaturedIds(newFeatured);
      if (!availableIds.includes(activeId)) setAvailableIds(prev => [...prev, activeId]);
      onChange(newFeatured.map(Number));
    } else if (isActiveInAvailable && !isOverInAvailable) {
       // Edge case: dropped from available to featured but dragOver didn't catch it
      const newAvailable = availableIds.filter(id => id !== activeId);
      setAvailableIds(newAvailable);
      if (!featuredIds.includes(activeId)) {
        const newFeatured = [...featuredIds, activeId];
        setFeaturedIds(newFeatured);
        onChange(newFeatured.map(Number));
      }
    } else {
      // Just notify parent of current order in featured
      onChange(featuredIds.map(Number));
    }
  };

  const dropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.4' } } }),
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <DroppableContainer 
          id="available" 
          title="Available Projects" 
          items={availableIds} 
          projectsMap={projectsMap} 
        />
        
        <DroppableContainer 
          id="featured" 
          title={listTitle || "Featured Projects"} 
          items={featuredIds} 
          projectsMap={projectsMap} 
        />

        <DragOverlay dropAnimation={dropAnimation}>
          {activeId && projectsMap[activeId] ? (
            <SortableItem id={activeId} project={projectsMap[activeId]} isOverlay />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
