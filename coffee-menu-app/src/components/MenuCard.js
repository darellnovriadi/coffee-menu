import React, { useState } from "react";

function MenuCard({ menu, updateMenu, deleteMenu }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(menu.name);
  const [editedPrice, setEditedPrice] = useState(menu.price);
  const [editedCategory, setEditedCategory] = useState(menu.category);

  const saveEdit = () => {
    updateMenu(menu.id, {
      name: editedName,
      price: parseInt(editedPrice),   // pastikan angka
      category: editedCategory,
    });
    setIsEditing(false); // tutup mode edit
  };

  return (
    <div className="card">
      {isEditing ? (
        <>
          <input
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
          />

          <input
            type="number"
            value={editedPrice}
            onChange={(e) => setEditedPrice(e.target.value)}
          />

          <select
            value={editedCategory}
            onChange={(e) => setEditedCategory(e.target.value)}
          >
            <option value="Coffee">Coffee</option>
            <option value="Non-Coffee">Non-Coffee</option>
            <option value="Tea">Tea</option>
          </select>

          <button onClick={saveEdit}>Simpan</button>
          <button onClick={() => setIsEditing(false)}>Batal</button>
        </>
      ) : (
        <>
          <h3>{menu.name}</h3>
          <p>Harga: Rp {menu.price}</p>
          <p>Kategori: {menu.category}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => deleteMenu(menu.id)} className="delete">
            Hapus
          </button>
        </>
      )}
    </div>
  );
}

export default MenuCard;
