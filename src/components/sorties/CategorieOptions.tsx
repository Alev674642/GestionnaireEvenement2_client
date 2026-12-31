import { CATEGORIES } from "./categories";

export default function CategorieOptions() {
  return (
    <>
      <option value="0"></option>
      {Object.entries(CATEGORIES).map(([value, { emoji, label }]) => (
        <option key={value} value={value}>
          {emoji} {label}
        </option>
      ))}
    </>
  );
}
