import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Course } from '../types';
import { Search, ShoppingCart, Tag, Star } from 'lucide-react';
import { generateCourseSummary } from '../services/geminiService';

const MOCK_COURSES: Course[] = [
  { 
    id: '1', 
    title: 'Master en IA Generativa', 
    description: 'Aprende a usar LLMs en tus apps.', 
    price: 49.99, 
    discountPrice: 29.99, 
    category: 'Tecnología', 
    image: 'https://picsum.photos/400/300?random=10', 
    rating: 4.8, 
    lessonsCount: 15 
  },
  { 
    id: '2', 
    title: 'Fotografía Creativa', 
    description: 'Domina la luz y la composición.', 
    price: 34.99, 
    category: 'Arte', 
    image: 'https://picsum.photos/400/300?random=11', 
    rating: 4.5, 
    lessonsCount: 20 
  },
  { 
    id: '3', 
    title: 'Finanzas Personales', 
    description: 'Gestiona tu dinero como un pro.', 
    price: 19.99, 
    discountPrice: 9.99, 
    category: 'Negocios', 
    image: 'https://picsum.photos/400/300?random=12', 
    rating: 4.9, 
    lessonsCount: 10 
  },
  { 
    id: '4', 
    title: 'Yoga para Principiantes', 
    description: 'Encuentra tu equilibrio.', 
    price: 24.99, 
    category: 'Salud', 
    image: 'https://picsum.photos/400/300?random=13', 
    rating: 4.7, 
    lessonsCount: 30 
  },
];

export const Courses: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [generatedSummaries, setGeneratedSummaries] = useState<Record<string, string>>({});

  useEffect(() => {
    // Simulate loading AI summaries for the first course purely for demo effect
    const loadSummary = async () => {
       const summary = await generateCourseSummary(MOCK_COURSES[0].title);
       setGeneratedSummaries(prev => ({ ...prev, [MOCK_COURSES[0].id]: summary }));
    };
    loadSummary();
  }, []);

  const filteredCourses = MOCK_COURSES.filter(c => 
    c.title.toLowerCase().includes(filter.toLowerCase()) || 
    c.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="p-6 pb-24 min-h-screen">
      <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400 mb-6">
        Explorar Cursos
      </h1>

      {/* Search Bar */}
      <div className="relative mb-8">
        <input
          type="text"
          placeholder="Buscar cursos, categorías..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
        />
        <Search className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" />
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <GlassCard key={course.id} className="group p-0 h-full flex flex-col" hoverEffect>
            <div className="relative h-40 overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                {course.rating}
              </div>
              {course.discountPrice && (
                 <div className="absolute bottom-2 left-2 bg-rose-500 px-2 py-1 rounded text-xs text-white font-bold flex items-center gap-1 shadow-lg">
                   <Tag className="w-3 h-3" />
                   OFERTA
                 </div>
              )}
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-violet-400 uppercase tracking-wide">{course.category}</span>
                <span className="text-xs text-slate-500">{course.lessonsCount} lecciones</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 leading-tight">{course.title}</h3>
              
              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {generatedSummaries[course.id] || course.description}
              </p>
              
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-col">
                    {course.discountPrice ? (
                        <>
                            <span className="text-slate-500 line-through text-xs">${course.price}</span>
                            <span className="text-2xl font-bold text-white">${course.discountPrice}</span>
                        </>
                    ) : (
                        <span className="text-2xl font-bold text-white">${course.price}</span>
                    )}
                </div>
                <button className="bg-white text-indigo-900 p-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10">
                    <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};