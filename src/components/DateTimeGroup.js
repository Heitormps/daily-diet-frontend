import Input from "./Input";

export default function DateTimeGroup({ date, time, setDate, setTime }) {
  return (
    <div className="grid grid-cols-2 gap-4 mb-4">
      <Input
        label="Data"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <Input
        label="Hora"
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
    </div>
  );
}
