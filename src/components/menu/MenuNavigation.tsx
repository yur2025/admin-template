import { defaultCategoryService } from "@/actions/category/get-categories";
import { MenuNavigationClient } from "./MenuNavigationClient";

export const MenuNavigation = async () => {
  const categoryTree = await defaultCategoryService.getCategories();
  return <MenuNavigationClient components={categoryTree} />;
};
