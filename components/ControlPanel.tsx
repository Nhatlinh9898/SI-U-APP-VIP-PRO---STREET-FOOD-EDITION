import React from 'react';
import { AppState, NicheOption, ConceptOption, SelectionOption, AspectRatio } from '../types';
import { NICHES, CONCEPTS, COMPOSITIONS, BACKGROUNDS, PROPS, FRAMES, EFFECTS, LIGHTING, COLOR_GRADING, CAMERA_ANGLES } from '../constants';

interface ControlPanelProps {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  onGenerate: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ state, updateState, onGenerate }) => {
  
  const renderSectionTitle = (title: string) => (
    <h3 className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-3 mt-6 border-l-2 border-amber-500 pl-2">
      {title}
    </h3>
  );

  const renderSelect = (label: string, value: string, options: SelectionOption[] | NicheOption[] | ConceptOption[], field: keyof AppState) => (
    <div className="mb-4">
      <label className="block text-neutral-400 text-[10px] uppercase font-bold mb-1">{label}</label>
      <select 
        value={value}
        onChange={(e) => updateState({ [field]: e.target.value })}
        className="w-full bg-neutral-900 border border-neutral-800 rounded text-sm text-white px-3 py-2 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all appearance-none cursor-pointer hover:bg-neutral-800"
      >
        {options.map(opt => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  const renderGridSelect = (label: string, value: string, options: any[], field: keyof AppState) => (
    <div className="mb-4">
      <label className="block text-neutral-400 text-[10px] uppercase font-bold mb-2">{label}</label>
      <div className="grid grid-cols-2 gap-2">
        {options.map(opt => (
            <button
                key={opt.id}
                onClick={() => updateState({ [field]: opt.id })}
                className={`text-xs p-2 rounded border text-left transition-all relative overflow-hidden group
                    ${value === opt.id 
                        ? 'bg-amber-900/40 border-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.2)]' 
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-600'}
                `}
            >
                <span className="relative z-10">{opt.label}</span>
                {value === opt.id && <div className="absolute inset-0 bg-amber-500/10 z-0 animate-pulse" />}
            </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full h-full bg-[#0a0a0a] overflow-y-auto hide-scrollbar p-6 pb-32 border-r border-neutral-800 relative">
        <div className="max-w-xl mx-auto space-y-2">
            
            {/* Field 1: 10 SUB-NICHES */}
            {renderSectionTitle("01. CHỦ ĐỀ NGÁCH (NICHE CORE)")}
            <div className="grid grid-cols-1 gap-2">
                {NICHES.map(niche => (
                    <button
                        key={niche.id}
                        onClick={() => updateState({ selectedNiche: niche.id })}
                        className={`p-3 rounded-lg border text-left transition-all flex flex-col gap-1 group
                            ${state.selectedNiche === niche.id
                                ? 'bg-gradient-to-r from-amber-900/50 to-neutral-900 border-amber-500 shadow-lg'
                                : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'}
                        `}
                    >
                        <span className={`font-bold text-sm ${state.selectedNiche === niche.id ? 'text-amber-400' : 'text-neutral-300'}`}>
                            {niche.label}
                        </span>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-wide group-hover:text-neutral-400">
                            {niche.description}
                        </span>
                    </button>
                ))}
            </div>

            {/* Field 2: 4 CONCEPTS */}
            {renderSectionTitle("02. CONCEPT CHI TIẾT (FULL OPTION)")}
            {renderGridSelect("Chọn Concept", state.selectedConcept, CONCEPTS, 'selectedConcept')}

            {/* Field 11 & 12: ASPECT RATIO & QUANTITY */}
            <div className="flex gap-4">
                <div className="flex-1">
                    {renderSectionTitle("TỶ LỆ KHUNG HÌNH")}
                    <div className="flex gap-2">
                        {["9:16", "1:1", "16:9"].map((ratio) => (
                            <button
                                key={ratio}
                                onClick={() => updateState({ aspectRatio: ratio as AspectRatio })}
                                className={`flex-1 aspect-square flex items-center justify-center rounded border font-bold text-xs
                                    ${state.aspectRatio === ratio 
                                        ? 'bg-white text-black border-white' 
                                        : 'bg-transparent text-neutral-500 border-neutral-800 hover:border-neutral-600'}
                                `}
                            >
                                {ratio}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    {renderSectionTitle("SỐ LƯỢNG ẢNH")}
                    <div className="flex gap-2">
                        {[1, 2, 3].map((qty) => (
                            <button
                                key={qty}
                                onClick={() => updateState({ quantity: qty })}
                                className={`flex-1 aspect-square flex items-center justify-center rounded border font-bold text-xs
                                    ${state.quantity === qty 
                                        ? 'bg-amber-500 text-black border-amber-500' 
                                        : 'bg-transparent text-neutral-500 border-neutral-800 hover:border-neutral-600'}
                                `}
                            >
                                {qty}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fields 3-10: 4 Options Each - Compact List */}
            {renderSectionTitle("03. TINH CHỈNH NÂNG CAO (DEEP CONTROL)")}
            <div className="grid grid-cols-2 gap-4">
                {renderSelect("Bố Cục", state.composition, COMPOSITIONS, 'composition')}
                {renderSelect("Bối Cảnh", state.background, BACKGROUNDS, 'background')}
                {renderSelect("Vật Cầm Tay", state.props, PROPS, 'props')}
                {renderSelect("Khung Viền", state.frame, FRAMES, 'frame')}
                {renderSelect("Hiệu Ứng", state.effect, EFFECTS, 'effect')}
                {renderSelect("Ánh Sáng", state.lighting, LIGHTING, 'lighting')}
                {renderSelect("Màu Sắc", state.colorGrading, COLOR_GRADING, 'colorGrading')}
                {renderSelect("Góc Máy", state.cameraAngle, CAMERA_ANGLES, 'cameraAngle')}
            </div>
        </div>

        {/* CREATE BUTTON - FIXED BOTTOM LEFT */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/90 to-transparent z-20">
            <button
                onClick={onGenerate}
                disabled={state.isGenerating}
                className={`
                    w-full py-5 px-6 rounded-xl font-black text-xl uppercase tracking-widest
                    flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(245,158,11,0.3)]
                    transition-all duration-300 transform active:scale-95
                    ${state.isGenerating 
                        ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' 
                        : 'bg-amber-500 text-black hover:bg-amber-400 hover:shadow-[0_0_60px_rgba(245,158,11,0.5)]'}
                `}
            >
                {state.isGenerating ? (
                    <>
                        <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>ĐANG KHỞI TẠO...</span>
                    </>
                ) : (
                    <>
                        <span>TẠO TÁC PHẨM</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </>
                )}
            </button>
        </div>
    </div>
  );
};

export default ControlPanel;
