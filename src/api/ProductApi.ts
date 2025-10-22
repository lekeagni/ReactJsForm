import axios from "./axios"; 

export interface ProductDTO {
  id?: number;             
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

export const getProductById = async (id: number): Promise<ProductDTO> => {
  const response = await axios.get(`/${id}`);
  return response.data;
};

export const updateProduct = async (id: number, product: ProductDTO): Promise<ProductDTO> => {
  const response = await axios.put(`/update/${id}`, product);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<boolean> => {
  const response = await axios.delete(`/delete/${id}`);
  return response.data;
};
