import { gql } from "graphql-request";

/**
 * Categories from the GraphQL API.
 * @see https://fakeapi.platzi.com/en/gql/categories/ — Platzi Fake Store API: Get all categories
 */
export type Category = {
  id: string;
  name: string;
  image?: string;
};

export type CategoriesListResponse = {
  categories: Category[];
};

/**
 * Get all categories.
 * Query matches Platzi Fake Store API schema (id, name, image).
 * @see https://fakeapi.platzi.com/en/gql/categories/
 */
export const CATEGORIES_LIST_QUERY = gql`
  query CategoriesList {
    categories {
      id
      name
      image
    }
  }
`;
