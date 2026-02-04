import React from 'react';
import { GeneratedImage } from '../types';

interface GalleryProps {
  images: GeneratedImage[];
  isGenerating: boolean;
}

const Gallery: React.FC<GalleryProps> = ({ images, isGenerating }) => {
  return (
    <div className="w-full h-full bg-[#050505] overflow-y-auto hide-scrollbar relative">
      {images.length === 0 && !isGenerating && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-700 p-10 text-center">
            <div className="w-24 h-24 border-2 border-neutral-800 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </div>
          <h2 className="text-2xl font-luxury text-neutral-600 mb-2">GALLERY TRỐNG</h2>
          <p className="text-sm font-light tracking-wide max-w-xs">
            Hãy chọn cấu hình và nhấn nút Tạo Tác Phẩm để kích hoạt hệ thống Neural Art.
          </p>
        </div>
      )}

      <div className="flex flex-col w-full min-h-full pb-20">
        {/* Placeholder for loading state */}
        {isGenerating && (
          <div className="w-full aspect-[9/16] bg-neutral-900 animate-pulse flex items-center justify-center border-b border-neutral-800 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
             <div className="text-amber-500/50 font-luxury text-4xl tracking-[0.5em] animate-pulse">RENDER...</div>
          </div>
        )}

        {/* Image Stack - Vertical Full Width */}
        {images.map((img) => (
          <div key={img.id} className="relative w-full group">
            <img 
              src={img.url} 
              alt={img.prompt}
              className="w-full h-auto object-cover block shadow-2xl"
              loading="lazy"
            />
            
            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <div className="border-l-4 border-amber-500 pl-4">
                  <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-1">Generated Result</p>
                  <p className="text-white text-sm font-light line-clamp-2 opacity-80">{img.prompt}</p>
               </div>
               <div className="mt-4 flex gap-4">
                 <button className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur rounded text-xs font-bold uppercase border border-white/20 text-white transition-colors">
                    Download 8K
                 </button>
                 <button className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/40 backdrop-blur rounded text-xs font-bold uppercase border border-amber-500/50 text-amber-500 transition-colors">
                    Upscale Face
                 </button>
               </div>
            </div>

            {/* Shine Effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] group-hover:animate-[shine_1s_ease-in-out]" />
          </div>
        ))}
        
        {/* Spacer at bottom */}
        <div className="h-24 w-full bg-[#050505]"></div>
      </div>

      <style>{`
        @keyframes shine {
            100% { transform: translateX(150%) skewX(-12deg); }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
