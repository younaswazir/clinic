export default function Select({ label, value, onChange, rows }) {
  return (
    <select required aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {rows.map((row) => (
        <option key={row._id || row.id} value={row._id || row.id}>
          {row.name}
        </option>
      ))}
    </select>
  );
}
