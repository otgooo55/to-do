export const Filter = ({ setFilter }) => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {["all", "completed", "active"].map((filter) => (
        <div key={index}>
          <button onClick={() => setFilter(filter)}>{filter}</button>
        </div>
      ))}
    </div>
  );
};
