import { useState, useEffect } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct as updateProductApi,
  deleteProduct as deleteProductApi,
} from "../api/ProductApi";

import type { ProductDTO } from "../api/ProductApi";
import { toast } from "react-toastify";

// Utilisation directe du type DTO comme Product
export type Product = ProductDTO;

type UseProductReturn = {
  products: Product[];
  addProduct: (product: Omit<Product, "product_id">) => Promise<void>;
  updateProduct: (product_id: number, product: Omit<Product, "product_id">) => Promise<void>;
  deleteProduct: (product_id: number) => Promise<void>;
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
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur inconnue";
      toast.error(message);
      console.error("Erreur lors de l'ajout du produit :", message);
    }
  };

  const addProduct = async (product: Omit<Product, "product_id">) => {
    try {
      const newProduct = await createProduct(product);
      setProducts((prev) => [...prev, newProduct]);

    } catch (error: any) {
      const message = error.response?.data?.message;
      toast.error(message);
      console.error("Erreur lors de l'ajout du produit :", message);
    }
  };

  const updateProduct = async (product_id: number, product: Omit<Product, "product_id">) => {
    try {
      const updatedProduct = await updateProductApi(product_id, product);
      setProducts((prev) =>
        prev.map((p) => (p.product_id === product_id ? updatedProduct : p))
      );
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur inconnue";
      toast.error(message);
      console.error("Erreur lors de la mis a jour du produit :", message);
    }
  };

  const deleteProduct = async (product_id: number) => {
    try {
      const success = await deleteProductApi(product_id);
      if (success) {
        setProducts((prev) => prev.filter((p) => p.product_id !== product_id));
      }
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur inconnue";
      toast.error(message);
      console.error("Erreur lors de la suppression du produit :", message);
    }
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  };
};
