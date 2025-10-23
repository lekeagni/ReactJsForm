import axios from "./axios"; 

export interface ProductDTO {
  product_id?: number;             
  name: string;
  categorie: string;
  prix: number;
}

export const createProduct = async (product: ProductDTO): Promise<ProductDTO> => {
  const response = await axios.post("/save", product);
  return response.data;
};

export const getAllProducts = async (): Promise<ProductDTO[]> => {
  const response = await axios.get("/");
  return response.data;
};

export const getProductById = async (product_id: number): Promise<ProductDTO> => {
  const response = await axios.get(`/${product_id}`);
  return response.data;
};

export const updateProduct = async (product_id: number, product: ProductDTO): Promise<ProductDTO> => {
  const response = await axios.put(`/update/${product_id}`, product);
  return response.data;
};

export const deleteProduct = async (product_id: number): Promise<boolean> => {
  const response = await axios.delete(`/delete/${product_id}`);
  return response.data;
};
