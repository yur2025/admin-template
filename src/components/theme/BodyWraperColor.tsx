"use client";
import { useThemeCT } from "@/app/(shop)/admin/template-component/hooks/useThemeCT";
import { useTheme } from "@/context/ThemeContext";
import React from "react";
interface Props {
  children: React.ReactNode;
}
export const BodyWraperColor = ({ children }: Props) => {
  const { theme } = useTheme();
  const { bgClass } = useThemeCT({ theme });

  return <div className={` ${bgClass}`}>{children}</div>;
};
