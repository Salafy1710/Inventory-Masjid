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
    <form onSubmit={handleSubmit} className="mb-6 space-y-3">
      <h2 className="text-lg font-semibold">Tambah Barang</h2>

      <input
        type="text"
        placeholder="Nama Barang"
        className="w-full border rounded-lg p-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Kuantitas"
        className="w-full border rounded-lg p-2"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button className="w-full bg-green-500 text-white py-2 rounded-lg">
        Tambah
      </button>
    </form>
  );
}