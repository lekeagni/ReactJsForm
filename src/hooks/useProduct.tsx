import { useState, useEffect } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct as updateProductApi,
  deleteProduct as deleteProductApi,
} from "../api/ProductApi";

import type { ProductDTO } from "../api/ProductApi";

// Utilisation directe du type DTO comme Product
export type Product = ProductDTO;

type UseProductReturn = {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => Promise<void>;
  updateProduct: (id: number, product: Omit<Product, "id">) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
};

export const useProduct = (): UseProductReturn => {
  const [products, setProducts] = useState<Product[]>([]);

  // Charger les produits au montage
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Erreur lors du chargement des produits :", error);
    }
  };

  const addProduct = async (product: Omit<Product, "id">) => {
    try {
      const newProduct = await createProduct(product);
      setProducts((prev) => [...prev, newProduct]);
    } catch (error) {
      console.error("Erreur lors de l'ajout du produit :", error);
    }
  };

  const updateProduct = async (id: number, product: Omit<Product, "id">) => {
    try {
      const updatedProduct = await updateProductApi(id, product);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? updatedProduct : p))
      );
    } catch (error) {
      console.error("Erreur lors de la mise à jour du produit :", error);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      const success = await deleteProductApi(id);
      if (success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du produit :", error);
    }
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  };
};
