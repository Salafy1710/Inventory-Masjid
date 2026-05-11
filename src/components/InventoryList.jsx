import { useSelector } from "react-redux";

export default function InventoryList() {
  const items = useSelector((state) => state.inventory.items);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Daftar Barang</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-sm">Belum ada data</p>
      ) : (
        <table className="w-full border rounded-lg overflow-hidden">
          <thead className="bg-green-500 text-white">
            <tr>
              <th className="p-2 text-left">Nama Barang</th>
              <th className="p-2 text-left">Kuantitas</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}