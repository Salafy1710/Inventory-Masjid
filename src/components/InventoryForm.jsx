import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/inventory/inventorySlice";

export default function InventoryForm() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !quantity) return;

    dispatch(
      addItem({
        name,
        quantity: Number(quantity),
      })
    );

    setName("");
    setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Tambah Barang</h2>

      <input
        type="text"
        placeholder="Nama Barang"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Kuantitas"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button type="submit">Tambah</button>
    </form>
  );
}