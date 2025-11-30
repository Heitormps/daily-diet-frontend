import Container from "../components/Container";
import Header from "../components/Header";
import Button from "../components/Button";

export default function CreateMeal() {
  return (
    <>
      <Header />
      <Container>
        <h1>Cadastrar Refeição</h1>

        <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          
          <div>
            <label>Nome da refeição:</label>
            <input type="text" placeholder="Ex: Almoço" required />
          </div>

          <div>
            <label>Descrição:</label>
            <textarea placeholder="Ex: Arroz, feijão, frango..." required />
          </div>

          <div>
            <label>Data e Hora:</label>
            <input type="datetime-local" required />
          </div>

          <div>
            <label>Está dentro da dieta?</label>
            <select required>
              <option value="true">Sim</option>
              <option value="false">Não</option>
            </select>
          </div>

          <Button
            title="Salvar Refeição"
            onClick={(e) => {
              e.preventDefault();
              alert("Refeição cadastrada! (backend será conectado depois)");
            }}
          />
        </form>
      </Container>
    </>
  );
}
