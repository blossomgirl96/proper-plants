import PlantCard from "./PlantCard";
import "./plants.css";

export default function PlantGrid({ plants, addToCart }) {
  return (
    <section className="plants">
      <ul>
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
        ))}
      </ul>
    </section>
  );
}
