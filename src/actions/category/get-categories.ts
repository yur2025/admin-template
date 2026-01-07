import { Category, CategoryElement, CategoryMenu } from "@/interfaces";

export interface CategoryRepository {
  getAllCategories(): Promise<CategoryElement[]>;
}

class StaticCategoryRepository implements CategoryRepository {
  async getAllCategories(): Promise<CategoryElement[]> {
    const { categoriesData } = await import("@/data-base/categories");
    return categoriesData.categories;
  }
}

export class CategoryService {
  constructor(private repository: CategoryRepository) {}

  async getCategories(): Promise<CategoryMenu[]> {
    try {
      const flatCategories = await this.repository.getAllCategories();
      const categoryTree = this.buildCategoryTree(flatCategories, 2);
      return categoryTree;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Error fetching categories");
    }
  }

  private buildCategoryTree(
    flatCategories: CategoryElement[],
    parentId = 1
  ): CategoryMenu[] {
    const tree: CategoryMenu[] = [];

    flatCategories.forEach((category) => {
      if (category.id_parent === parentId) {
        const children = this.buildCategoryTree(flatCategories, category.id);

        const node: CategoryMenu = {
          id: category.id,
          description: category.name,
          children: children.length > 0 ? children : null,
          href: `/category/cat${category.id}/${category.name.replace(
            /\s+/g,
            "-"
          )}`,
          title: category.name,
        };
        tree.push(node);
      }
    });

    return tree;
  }
}

export const defaultCategoryService = new CategoryService(
  new StaticCategoryRepository()
);
