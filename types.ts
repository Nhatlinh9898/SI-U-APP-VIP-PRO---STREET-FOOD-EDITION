export interface NicheOption {
  id: string;
  label: string;
  description: string;
  promptPart: string;
}

export interface ConceptOption {
  id: string;
  label: string;
  detail: string;
  promptPart: string;
}

export interface SelectionOption {
  id: string;
  label: string;
  promptPart: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface AppState {
  selectedNiche: string;
  selectedConcept: string;
  composition: string;
  background: string;
  props: string;
  frame: string;
  effect: string;
  lighting: string;
  colorGrading: string;
  cameraAngle: string;
  aspectRatio: "9:16" | "1:1" | "16:9";
  quantity: number;
  userImage: string | null; // Base64
  isGenerating: boolean;
  gallery: GeneratedImage[];
}

export type AspectRatio = "9:16" | "1:1" | "16:9";