import { useProduct } from "../hooks/useProduct";
import type { Product } from "../hooks/useProduct";
import { useState, useEffect } from "react";
import { Button, Input, Modal } from "../ui";
import "../style/ui.css";
import "../style/login.css";
import { Header } from "./Header";

export const ProductList: React.FC = () => {
  const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProduct();
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: "",
    categorie: "",
    prix: 0.0,
  });

  useEffect(() => {
    if (editId !== null) {
      const product = products.find((p) => p.id === editId);
      if (product) {
        setFormData({
          name: product.name,
          categorie: product.categorie,
          prix: product.prix,
        });
      }
    } else {
      setFormData({ name: "", categorie: "", prix: 0.0 });
    }
  }, [editId, products]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.categorie || !formData.prix) {
      alert("Tous les champs sont obligatoires");
      return;
    }

    try {
      setSubmitLoading(true);
      if (editId !== null) {
        await updateProduct(editId, formData);
        alert("Produit modifié avec succès!");
      } else {
        await addProduct(formData);
        alert("Produit ajouté avec succès!");
      }

      setFormData({ name: "", categorie: "", prix: 0.0 });
      setEditId(null);
    } catch (err) {
      alert("Une erreur s'est produite. Veuillez réessayer.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      try {
        await deleteProduct(productToDelete.id);
        alert("Produit supprimé avec succès!");
        setDeleteModalOpen(false);
        setProductToDelete(null);
      } catch (err) {
        alert("Erreur lors de la suppression du produit.");
      }
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setProductToDelete(null);
  };

  return (
    <>
      <Header userName="Jean Dupont" />
      
      {/* Affichage des erreurs */}
      {error && (
        <div style={{
          padding: "1rem",
          background: "#fee2e2",
          color: "#991b1b",
          borderRadius: "8px",
          margin: "1rem",
          border: "1px solid #fecaca"
        }}>
          ⚠️ {error}
        </div>
      )}

      <section className="product-layout">
        <form className="product-form" onSubmit={handleSubmit}>
          <div className="header">
            <h3>
              {editId !== null
                ? "Mise à jour du produit"
                : "Ajout d'un nouveau produit"}
            </h3>
          </div>
          <div className="container">
            <Input
              label="Nom du produit"
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Ex : Ordinateur"
              disabled={submitLoading}
            />
          </div>

          <div className="container">
            <Input
              label="Catégorie"
              type="text"
              name="categorie"
              value={formData.categorie}
              onChange={(e) =>
                setFormData({ ...formData, categorie: e.target.value })
              }
              placeholder="Ex : Électronique"
              disabled={submitLoading}
            />
          </div>

          <div className="container">
            <Input
              label="Prix"
              type="number"
              name="prix"
              value={formData.prix.toString()}
              onChange={(e) =>
                setFormData({ ...formData, prix: parseFloat(e.target.value) || 0 })
              }
              placeholder="Ex : 299.99"
              disabled={submitLoading}
            />
          </div>

          <div className="form-buttons">
            <Button
              label={submitLoading ? "Chargement..." : (editId !== null ? "Modifier" : "Ajouter")}
              type="submit"
              variant="primary"
              disabled={submitLoading}
            />
            {editId !== null && (
              <Button
                label="Annuler"
                type="button"
                variant="secondary"
                onClick={() => setEditId(null)}
                disabled={submitLoading}
              />
            )}
          </div>
        </form>

        <div className="product-table-container">
          <h2>Liste des produits</h2>
          
          {loading && products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
              <div style={{ fontSize: "24px", marginBottom: "0.5rem" }}>⏳</div>
              Chargement des produits...
            </div>
          ) : (
            <table className="table-bordered table-stripped">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Catégorie</th>
                  <th>Prix</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>
                      Aucun produit pour le moment
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.categorie}</td>
                      <td>{p.prix} FCFA</td>
                      <td>
                        <Button
                          label="Modifier"
                          variant="info"
                          type="button"
                          onClick={() => setEditId(p.id)}
                          disabled={loading}
                        />
                        <Button
                          label="Supprimer"
                          variant="danger"
                          type="button"
                          onClick={() => handleDeleteClick(p)}
                          disabled={loading}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* MODAL DE CONFIRMATION */}
      <Modal
        open={deleteModalOpen}
        onClose={cancelDelete}
        title="Confirmer la suppression"
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <p style={{ marginBottom: "1rem", color: "#2d3748", fontSize: "15px" }}>
            Êtes-vous sûr de vouloir supprimer ce produit ?
          </p>
          {productToDelete && (
            <div
              style={{
                background: "#f7fafc",
                padding: "1rem",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
              }}
            >
              <p style={{ margin: "0 0 0.5rem 0", fontWeight: "600", color: "#1a202c" }}>
                {productToDelete.name}
              </p>
              <p style={{ margin: "0", fontSize: "14px", color: "#64748b" }}>
                Catégorie: {productToDelete.categorie} | Prix: {productToDelete.prix} FCFA
              </p>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
          <Button
            label="Annuler"
            variant="secondary"
            type="button"
            onClick={cancelDelete}
          />
          <Button
            label="Supprimer"
            variant="danger"
            type="button"
            onClick={confirmDelete}
          />
        </div>
      </Modal>
    </>
  );
};

export default ProductList;