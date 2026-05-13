import ItemList from "../../components/ItemList/ItemList.jsx";
import useAuth from "../../hooks/useAuth.js";

function Crews({ projectName }) {
  const user = useAuth();
  return (
    <div className="crews">
      <h2>Crews</h2>
      <div className="actions">
        <button>Add Crew</button>
      </div>
      <ItemList items />
    </div>
  );
}
