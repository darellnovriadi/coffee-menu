import React, { useState } from "react";

function MenuForm({ addMenu }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !category) return;

    addMenu({
      name,
      price: parseInt(price),  // pastikan integer
      category,
    });

    setName("");
    setPrice("");
    setCategory("");
  };

  return (
    <form className="menu-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama Minuman"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Harga"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Pilih Kategori</option>
        <option value="Coffee">Coffee</option>
        <option value="Non-Coffee">Non-Coffee</option>
        <option value="Tea">Tea</option>
      </select>

      <button type="submit">Tambah Menu</button>
    </form>
  );
}

export default MenuForm;
