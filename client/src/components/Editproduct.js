import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editproduct } from '../JS/productslice';
import './Editproduct.css';

function Editproduct({ el, ping, setping }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [edited, setEdited] = useState({
    imageproduit: el?.imageproduit,
    nomproduit: el?.nomproduit,
    description: el?.description,
    prix: el?.prix,
    categorie: el?.categorie,
    quantité: el?.quantité,
    artisan: el?.artisan,
  });

  const handleSave = () => {
    dispatch(editproduct({ id: el?._id, edited }));
    setShow(false);
    alert('Votre produit est bien modifié');
    setping(!ping);
  };

  return (
    <>
      <button className="edit5-btn" onClick={() => setShow(true)}>
        Edit
      </button>

      {show && (
        <div className="overlay5" onClick={() => setShow(false)}>
          <div className="dialog5" onClick={(e) => e.stopPropagation()}>
            <div className="dialog5-header">
              <h3>Edit Product</h3>
              <button className="close5-btn" onClick={() => setShow(false)}>✕</button>
            </div>

            <div className="dialog5-body">
              <label>Image URL</label>
              <input
                type="text"
                value={edited.imageproduit || ''}
                onChange={(e) => setEdited({ ...edited, imageproduit: e.target.value })}
              />

              <label>Nom produit</label>
              <input
                type="text"
                value={edited.nomproduit || ''}
                onChange={(e) => setEdited({ ...edited, nomproduit: e.target.value })}
              />

              <label>Description</label>
              <input
                type="text"
                value={edited.description || ''}
                onChange={(e) => setEdited({ ...edited, description: e.target.value })}
              />

              <label>Prix</label>
              <input
                type="text"
                value={edited.prix || ''}
                onChange={(e) => setEdited({ ...edited, prix: e.target.value })}
              />

              <label>Catégorie</label>
              <select
                value={edited.categorie || ''}
                onChange={(e) => setEdited({ ...edited, categorie: e.target.value })}
              >
                <option value="">-- Catégorie --</option>
                <option value="Bijoux">Bijoux</option>
                <option value="Produits en bois">Produits en bois</option>
                <option value="Halfa">Halfa</option>
                <option value="Décoration">Décoration</option>
                <option value="Poteries">Poteries</option>
                <option value="Bougies artisanales">Bougies artisanales</option>
                   <option value="Tapisserie">Tapisserie</option> 
                    <option value="Vêtements traditionnel">Vêtements traditionnel</option>
              </select>

              <label>Quantité</label>
              <input
                type="text"
                value={edited.quantité || ''}
                onChange={(e) => setEdited({ ...edited, quantité: e.target.value })}
              />

              <label>Artisan</label>
              <input
                type="text"
                value={edited.artisan || ''}
                onChange={(e) => setEdited({ ...edited, artisan: e.target.value })}
              />
            </div>

            <div className="dialog5-footer">
              <button className="cancel5-btn" onClick={() => setShow(false)}>Annuler</button>
              <button className="save5-btn" onClick={handleSave}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Editproduct;