import React, { useState } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import Gallery from './components/Gallery';
import { AppState, GeneratedImage } from './types';
import { generateImages } from './services/gemini';
import { NICHES, CONCEPTS } from './constants';

const initialState: AppState = {
  selectedNiche: NICHES[0].id,
  selectedConcept: CONCEPTS[0].id,
  composition: 'comp0',
  background: 'bg0',
  props: 'prop0',
  frame: 'frame0',
  effect: 'eff0',
  lighting: 'light0',
  colorGrading: 'col0',
  cameraAngle: 'cam0',
  aspectRatio: "9:16",
  quantity: 1,
  userImage: null,
  isGenerating: false,
  gallery: [],
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(initialState);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    if (state.isGenerating) return;

    setState(prev => ({ ...prev, isGenerating: true }));

    try {
      const imageUrls = await generateImages(state);
      
      const newImages: GeneratedImage[] = imageUrls.map(url => ({
        id: Date.now().toString() + Math.random().toString(),
        url,
        prompt: `Niche: ${state.selectedNiche}, Concept: ${state.selectedConcept}`, // Simplified prompt log
        timestamp: Date.now()
      }));

      setState(prev => ({
        ...prev,
        isGenerating: false,
        gallery: [...newImages, ...prev.gallery] // Add to top
      }));

    } catch (error) {
      console.error("Generation error:", error);
      setState(prev => ({ ...prev, isGenerating: false }));
      alert("Hệ thống đang quá tải hoặc gặp sự cố mạng. Vui lòng thử lại!");
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#050505] text-white overflow-hidden">
      {/* 1/3 Header */}
      <Header 
        userImage={state.userImage} 
        onImageUpload={(base64) => updateState({ userImage: base64 })} 
      />

      {/* 50/50 Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: 50% Control */}
        <div className="w-1/2 h-full">
            <ControlPanel 
                state={state} 
                updateState={updateState} 
                onGenerate={handleGenerate} 
            />
        </div>

        {/* Right: 50% Gallery */}
        <div className="w-1/2 h-full border-l border-neutral-800">
            <Gallery 
                images={state.gallery} 
                isGenerating={state.isGenerating} 
            />
        </div>
      </div>
    </div>
  );
};

export default App;
