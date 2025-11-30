import Container from "../components/Container";
import Header from "../components/Header";
import MealCard from "../components/MealCard";
import Button from "../components/Button";

export default function Home() {
  return (
    <>
      <Header />
      <Container>
        <h1>Refeições</h1>

        <Button
          title="Nova Refeição"
          onClick={() => alert("Tela de cadastro")}
        />

        <MealCard
          id={1}
          name="Café da manhã"
          date="2025-11-30 08:00"
          insideDiet={true}
        />

        <MealCard
          id={2}
          name="Almoço"
          date="2025-11-30 12:00"
          insideDiet={false}
        />
      </Container>
    </>
  );
}
