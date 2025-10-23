import { useState, useEffect } from "react";
import { useProduct } from "../hooks/useProduct";
import type { Product } from "../hooks/useProduct";
import { Button, Input, Modal } from "../ui";
import "../style/ui.css";
import "../style/login.css";
import { Header } from "./Header";
import { toast } from "react-toastify";

export const ProductList: React.FC = () => {
  const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProduct();

  const [editId, setEditId] = useState<number | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const [formData, setFormData] = useState<Omit<Product, "product_id">>({
    name: "",
    categorie: "",
    prix: 0.0,
  });

  // ⚙️ Synchronise le formulaire lorsqu'on modifie un produit
  useEffect(() => {
    if (editId !== null) {
      const product = products.find((p) => p.product_id === editId);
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

  // ✅ Gestion du formulaire d’ajout / modification
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.categorie || formData.prix <= 0) {
      toast.warning("Tous les champs sont obligatoires et le prix doit être supérieur à 0.");
      return;
    }

    try {
      setSubmitLoading(true);

      if (editId !== null) {
        await updateProduct(editId, formData);
        toast.success("Produit modifié avec succès !");
      } else {
        await addProduct(formData);
        toast.success("Produit ajouté avec succès !");
      }

      setFormData({ name: "", categorie: "", prix: 0.0 });
      setEditId(null);
    } catch (err) {
      console.error(err);
      toast.warning("Une erreur s'est produite. Veuillez réessayer.");
    } finally {
      setSubmitLoading(false);
    }
  };

  // 🗑️ Gestion de la suppression
  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      await deleteProduct(productToDelete.product_id);
      toast.success("Produit supprimé avec succès !");
      setDeleteModalOpen(false);
      setProductToDelete(null);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression du produit.");
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setProductToDelete(null);
  };

  return (
    <>
      <Header userName="Jean Dupont" />

      <section className="product-layout">
        <form className="product-form" onSubmit={handleSubmit}>
          <div className="header">
            <h2>{editId !== null ? "Mise à jour du produit" : "Ajout d'un nouveau produit"}</h2>
          </div>

          <div className="container">
            <Input
              label="Nom du produit"
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
              placeholder="Ex : Électronique"
              disabled={submitLoading}
            />
          </div>

          <div className="container">
            <Input
              label="Prix"
              type="number"
              name="prix"
              step="0.01"
              value={formData.prix.toString()}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  prix: parseFloat(e.target.value) || 0,
                })
              }
              placeholder="Ex : 299.99"
              disabled={submitLoading}
            />
          </div>

          <div className="form-buttons">
            <Button
              label={
                submitLoading
                  ? "Chargement..."
                  : editId !== null
                  ? "Modifier"
                  : "Ajouter"
              }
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

        {/* 🧩 TABLEAU DES PRODUITS */}
        <div className="product-table-container">
          <h2>Liste des produits</h2>

          {loading && products.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
              <div style={{ fontSize: "24px", marginBottom: "0.5rem" }}>⏳</div>
              Chargement des produits...
            </div>
          ) : (
            <table className="table-bordered table-striped">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Nom</th>
                  <th>Catégorie</th>
                  <th>Prix</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        textAlign: "center",
                        padding: "2rem",
                        color: "#64748b",
                      }}
                    >
                      Aucun produit pour le moment
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.product_id}>
                      <td>{p.product_id}</td>
                      <td>{p.name}</td>
                      <td>{p.categorie}</td>
                      <td>{p.prix} FCFA</td>
                      <td style={{ display: "flex", gap: "0.5rem" }}>
                        <Button
                          label="Modifier"
                          variant="info"
                          type="button"
                          onClick={() => setEditId(p.product_id)}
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

      {/* MODAL DE SUPPRESSION */}
      <Modal open={deleteModalOpen} onClose={cancelDelete} title="Confirmer la suppression">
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
              <p
                style={{
                  margin: "0 0 0.5rem 0",
                  fontWeight: 600,
                  color: "#1a202c",
                }}
              >
                {productToDelete.name}
              </p>
              <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>
                Catégorie: {productToDelete.categorie} | Prix: {productToDelete.prix} FCFA
              </p>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
          <Button label="Annuler" variant="secondary" type="button" onClick={cancelDelete} />
          <Button label="Supprimer" variant="danger" type="button" onClick={confirmDelete} />
        </div>
      </Modal>
    </>
  );
};

export default ProductList;
