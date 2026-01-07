import { Settings, RotateCcw, Save, Check } from "lucide-react";
import React, { useState } from "react";
interface Props {
  title: string;
  subTitle: string;
  children?: React.ReactNode;
}

export const HeaderComponent = ({ title, subTitle, children }: Props) => {
  return (
    <header className="sticky top-0 z-40 border-b border-border  backdrop-blur-sm">
      <div className=" mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">{title}</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                {subTitle}
              </p>
            </div>
          </div>

          {children}
        </div>
      </div>
    </header>
  );
};
