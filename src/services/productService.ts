import { Product, ProductFormData } from '../types';

export class ProductService {
  private static products: Product[] = [
    {
      id: '1',
      barcode: '7501234567890',
      name: 'Producto Ejemplo',
      description: 'Este es un producto de ejemplo para demostración',
      price: 99.99
    }
  ];

  static getAllProducts(): Product[] {
    return [...this.products];
  }

  static getProductById(id: string): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  static getProductByBarcode(barcode: string): Product | undefined {
    return this.products.find(product => product.barcode === barcode);
  }

  static createProduct(barcode: string, formData: ProductFormData): Product {
    const newProduct: Product = {
      id: Date.now().toString(),
      barcode,
      name: formData.name,
      description: formData.description,
      price: formData.price ? parseFloat(formData.price) : undefined
    };

    this.products.push(newProduct);
    return newProduct;
  }

  static updateProduct(id: string, formData: ProductFormData): Product | null {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      return null;
    }

    this.products[productIndex] = {
      ...this.products[productIndex],
      name: formData.name,
      description: formData.description,
      price: formData.price ? parseFloat(formData.price) : undefined
    };

    return this.products[productIndex];
  }

  static deleteProduct(id: string): boolean {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      return false;
    }

    this.products.splice(productIndex, 1);
    return true;
  }

  static barcodeExists(barcode: string): boolean {
    return this.products.some(product => product.barcode === barcode);
  }

  static validateProductFormData(formData: ProductFormData): string[] {
    const errors: string[] = [];

    if (!formData.name.trim()) {
      errors.push('El nombre del producto es requerido');
    }

    if (formData.price && formData.price.trim()) {
      const price = parseFloat(formData.price);
      if (isNaN(price) || price < 0) {
        errors.push('El precio debe ser un número válido');
      }
    }

    return errors;
  }
}