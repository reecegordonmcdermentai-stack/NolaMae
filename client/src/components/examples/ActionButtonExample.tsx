import ActionButton from "../ActionButton";

export default function ActionButtonExample() {
  return (
    <div className="space-y-4 max-w-md mx-auto p-4">
      <ActionButton type="bottle" onClick={() => console.log("Bottle logged")} />
      <ActionButton type="nappy" onClick={() => console.log("Nappy logged")} />
    </div>
  );
}
