import React, { useState, useEffect } from "react";
import MenuForm from "./components/MenuForm";
import MenuList from "./components/MenuList";
import "./App.css";

function App() {
  const [menus, setMenus] = useState([]);

  // GET DATA dari backend
  useEffect(() => {
    fetch("http://localhost:5000/menu")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error("Error fetching menu:", err));
  }, []);

  // CREATE menu (POST)
  const addMenu = async (menu) => {
    try {
      const res = await fetch("http://localhost:5000/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(menu),
      });

      const newMenu = await res.json();
      setMenus([...menus, newMenu]);
    } catch (error) {
      console.error("Error adding menu:", error);
    }
  };

  // UPDATE menu (PUT)
  const updateMenu = async (id, updatedMenu) => {
    try {
      const res = await fetch(`http://localhost:5000/menu/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedMenu),
      });

      const newData = await res.json();

      setMenus(menus.map((m) => (m.id === id ? newData : m)));
    } catch (error) {
      console.error("Error updating menu:", error);
    }
  };

  // DELETE menu (DELETE)
  const deleteMenu = async (id) => {
    try {
      await fetch(`http://localhost:5000/menu/${id}`, {
        method: "DELETE",
      });

      setMenus(menus.filter((m) => m.id !== id));
    } catch (error) {
      console.error("Error deleting menu:", error);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Coffee Shop Menu Manager</h1>

      <MenuForm addMenu={addMenu} />
      
      <MenuList 
        menus={menus} 
        updateMenu={updateMenu} 
        deleteMenu={deleteMenu} 
      />
    </div>
  );
}

export default App;
