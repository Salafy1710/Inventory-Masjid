import InventoryForm from "./components/InventoryForm";
import InventoryList from "./components/InventoryList";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Masjid</h1>
      <InventoryForm />
      <InventoryList />
    </div>
  );
}