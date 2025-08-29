// TypeScript interfaces for the simplified facial recognition app
export interface User {
  id: string;
  cuil: string;
}

export interface CameraProps {
  onCapture: (imageUri: string) => void;
  style?: any;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  CuilInput: undefined;
  CameraRegister: { cuil: string };
  FacialRecognition: undefined;
};
