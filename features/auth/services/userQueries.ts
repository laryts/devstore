import { gql } from "graphql-request";

export type AddUserResponse = {
  addUser: {
    id: string;
    name: string;
    avatar?: string;
  };
};

export type AddUserVariables = {
  name: string;
  email: string;
  password: string;
  avatar?: string;
};

export const ADD_USER_MUTATION = gql`
  mutation AddUser(
    $name: String!
    $email: String!
    $password: String!
    $avatar: String
  ) {
    addUser(
      data: { name: $name, email: $email, password: $password, avatar: $avatar }
    ) {
      id
      name
      avatar
    }
  }
`;

export type IsAvailableResponse = {
  isAvailable: boolean;
};

export type IsAvailableVariables = {
  email: string;
};

export const IS_AVAILABLE_QUERY = gql`
  query IsAvailable($email: String!) {
    isAvailable(email: $email)
  }
`;
