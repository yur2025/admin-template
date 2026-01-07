export interface CategoryResponse {
  categories: CategoryElement[];
  message: string;
}

export interface CategoryElement {
  id: number;
  id_parent: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
  children?: Category[] | null;
}

export interface CategoryMenu {
  id: number;
  title: string;
  href: string;
  description: string;
  children?: CategoryMenu[] | null;
}
