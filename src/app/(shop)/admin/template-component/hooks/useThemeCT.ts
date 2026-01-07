interface Props {
  theme: string | undefined;
}
export const useThemeCT = ({ theme }: Props) => {
  const bgClass =
    theme === "dark"
      ? "bg-gradient-to-br from-slate-900 to-slate-800"
      : "bg-gradient-to-br from-slate-50 to-slate-100";

  const headerBgClass =
    theme === "dark"
      ? "border-slate-700 bg-slate-900/50"
      : "border-slate-200 bg-white/50";

  const cardBgClass =
    theme === "dark"
      ? "border-slate-700 bg-slate-800/50"
      : "border-slate-200 bg-white";

  const inputBgClass =
    theme === "dark"
      ? "bg-slate-900 border-slate-600 text-slate-100 placeholder:text-slate-500"
      : "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400";

  const textColorClass = theme === "dark" ? "text-slate-200" : "text-slate-700";
  return {
    bgClass,
    headerBgClass,
    cardBgClass,
    inputBgClass,
    textColorClass,
  };
};
