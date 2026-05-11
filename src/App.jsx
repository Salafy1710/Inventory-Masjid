import InventoryForm from "./components/InventoryForm";
import InventoryList from "./components/InventoryList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Inventory Masjid
        </h1>

        <InventoryForm />
        <InventoryList />
      </div>
    </div>
  );
}
