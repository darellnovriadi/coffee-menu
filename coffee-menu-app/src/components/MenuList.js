import React from "react";
import MenuCard from "./MenuCard";

function MenuList({ menus, updateMenu, deleteMenu }) {
  return (
    <div className="menu-list">
      {menus.length === 0 ? (
        <p className="empty">Belum ada menu. Tambahkan dulu.</p>
      ) : (
        menus.map((menu) => (
          <MenuCard
            key={menu.id}
            menu={menu}
            updateMenu={updateMenu}
            deleteMenu={deleteMenu}
          />
        ))
      )}
    </div>
  );
}

export default MenuList;
