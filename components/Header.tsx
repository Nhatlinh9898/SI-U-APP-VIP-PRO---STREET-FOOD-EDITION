import React, { useRef } from 'react';
import { APP_NAME, APP_SUBTITLE } from '../constants';

interface HeaderProps {
  userImage: string | null;
  onImageUpload: (base64: string) => void;
}

const Header: React.FC<HeaderProps> = ({ userImage, onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <header className="h-[33vh] w-full bg-gradient-to-b from-neutral-900 to-black border-b border-neutral-800 flex flex-col justify-center items-center relative overflow-hidden z-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center mix-blend-overlay pointer-events-none" />
      
      <div className="z-10 flex flex-col items-center gap-6 animate-float">
        <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-luxury text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)] tracking-tighter">
            {APP_NAME}
            </h1>
            <p className="text-amber-500/80 tracking-[0.3em] text-sm md:text-base mt-2 font-bold uppercase">
            {APP_SUBTITLE}
            </p>
        </div>

        {/* DIVINE UPLOAD PORTAL */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="group relative cursor-pointer w-64 h-32 md:w-80 md:h-40 border-2 border-dashed border-amber-500/30 rounded-2xl bg-black/40 backdrop-blur-sm hover:bg-amber-900/10 hover:border-amber-400 transition-all duration-500 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]"
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
          
          {userImage ? (
            <img 
              src={userImage} 
              alt="Uploaded" 
              className="w-full h-full object-contain p-2 animate-in fade-in zoom-in duration-300"
            />
          ) : (
            <div className="flex flex-col items-center text-amber-500/50 group-hover:text-amber-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span className="text-xs font-bold tracking-widest uppercase">Tap to Upload Face</span>
            </div>
          )}
          
          {/* Scanner Effect */}
          <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/50 shadow-[0_0_10px_#f59e0b] animate-[scan_2s_linear_infinite] opacity-0 group-hover:opacity-100 pointer-events-none" />
        </div>
      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </header>
  );
};

export default Header;
