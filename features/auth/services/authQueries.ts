import { gql } from "graphql-request";

export type LoginResponse = {
  login: {
    access_token: string;
    refresh_token: string;
  };
};

export type LoginVariables = {
  email: string;
  password: string;
};

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      access_token
      refresh_token
    }
  }
`;

export type MyProfileUser = {
  id: string;
  name: string;
  avatar?: string;
  email?: string;
};

export type MyProfileResponse = {
  myProfile: MyProfileUser;
};

export const MY_PROFILE_QUERY = gql`
  query MyProfile {
    myProfile {
      id
      name
      avatar
      email
    }
  }
`;

export type RefreshTokenResponse = {
  refreshToken: {
    access_token: string;
    refresh_token: string;
  };
};

export type RefreshTokenVariables = {
  refreshToken: string;
};

export const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      access_token
      refresh_token
    }
  }
`;
