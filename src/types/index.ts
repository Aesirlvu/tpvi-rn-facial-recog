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

// Product Management Interfaces
export interface Product {
  id: string;
  barcode: string;
  name: string;
  description?: string;
  price?: number;
}

export interface BarcodeScannerProps {
  onBarcodeScanned: (barcode: string) => void;
  onCancel: () => void;
  style?: any;
}

export interface ProductFormData {
  name: string;
  description?: string;
  price?: string;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  CuilInput: undefined;
  CameraRegister: { cuil: string };
  FacialRecognition: undefined;
  ProductManagement: undefined;
  ProductScanner: { existingProduct?: Product };
};
