import React from "react";
import { HeaderActios } from "../header-actions/HeaderActios";
import { Logo } from "../header-logo/Logo";
import { MenuNavigation } from "../menu/MenuNavigation";
import { MovileMenu } from "../movile-menu/MovileMenu";
import { SiteHeader } from "./SiteHeader";
import { SearchInput } from "../header-actions/SearchInput";

export const HeaderWrapper = () => {
  return (
    <SiteHeader>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 lg:gap-4">
          <Logo />
        </div>
        {/* Mobile Menu */}

        <div className="lg:flex">
          <MovileMenu />
        </div>

        <SearchInput />
        {/* Desktop Navigation */}
        {/* <div className="hidden lg:flex items-center justify-center flex-1 px-8">
          <MenuNavigation />
        </div> */}

        {/* Actions */}
        <HeaderActios />
      </div>
    </SiteHeader>
  );
};
