import { gql } from "graphql-request";

/** Response types for product queries (hand-written; replace with codegen later if needed). */
export type ProductCategory = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: ProductCategory;
};

export type ProductsListResponse = {
  products: Product[];
};

export type ProductByIdResponse = {
  product: Product;
};

export const PRODUCTS_LIST_QUERY = gql`
  query ProductsList($limit: Int, $offset: Int) {
    products(limit: $limit, offset: $offset) {
      id
      title
      price
      description
      images
      category {
        id
        name
      }
    }
  }
`;

export const PRODUCT_BY_ID_QUERY = gql`
  query ProductById($id: ID!) {
    product(id: $id) {
      id
      title
      price
      description
      images
      category {
        id
        name
      }
    }
  }
`;
