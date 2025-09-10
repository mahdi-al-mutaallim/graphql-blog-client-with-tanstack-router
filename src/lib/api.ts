import { gql } from "@apollo/client";

export const GET_BLOGS = gql`
  query BlogsQuery {
    posts {
      success
      message
      data {
        id
        title
        content
        published
        createdAt
        author {
          name
          email
        }
      }
    }
  }
`;

export const GET_BLOG = gql`
  query PostQuery($postId: ID!) {
    post(id: $postId) {
      success
      message
      data {
        id
        title
        content
        published
        createdAt
        author {
          name
          email
        }
      }
    }
  }
`;

export const SIGNIN_USER = gql`
mutation AuthSignin($email: String!, $password: String!) {
  signin(email: $email, password: $password) {
    success
    message
    data
  }
}`;

export const SIGNUP_USER = gql`
mutation AuthSignUp($name: String!, $bio:String!, $email: String!, $password: String!) {
  signup(name: $name, bio: $bio, email: $email, password: $password) {
    success
    message
    data
  }
}
`;

export const GET_PROFILE = gql`
query GetProfile {
  profile {
    success
    message
    data {
      bio
      user {
        name
        email
      }
    }
  }
}
`;

export const UPDATE_PROFILE = gql`
mutation UpdateProfile($bio: String!) {
  updateProfile(bio: $bio) {
    success
    message
    data {
      id
      bio
      createdAt
    }
  }
}
`;
