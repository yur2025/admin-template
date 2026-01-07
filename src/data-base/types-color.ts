export interface ColorOption {
  name: string;
  class: string;
  color: string; // Para calcular contraste automáticamente
}
// Single source of truth para colores predefinidos
export const PREDEFINED_COLORS: ColorOption[] = [
  { name: "White", class: "bg-white", color: "#ffffff" },
  { name: "Dark", class: "bg-slate-900", color: "#0f172a" },
  { name: "Gray", class: "bg-gray-500", color: "#6b7280" },
  { name: "Blue", class: "bg-blue-500", color: "#3b82f6" },
  { name: "Green", class: "bg-green-500", color: "#22c55e" },
  { name: "Yellow", class: "bg-yellow-400", color: "#facc15" },
  { name: "Teal", class: "bg-teal-500", color: "#14b8a6" },
  { name: "Orange", class: "bg-orange-500", color: "#f97316" },
  { name: "Amber", class: "bg-amber-500", color: "#f59e0b" },
  { name: "Purple", class: "bg-purple-500", color: "#a855f7" },
  { name: "Emerald", class: "bg-emerald-500", color: "#10b981" },
  { name: "Sky", class: "bg-sky-500", color: "#0ea5e9" },
  { name: "Lime", class: "bg-lime-500", color: "#84cc16" },
  { name: "Pink", class: "bg-pink-500", color: "#ec4899" },
];
