import { gql } from "@apollo/client";

// ─── Fragments ─────────────────────────────────────────────────────────────────

export const SEO_FIELDS = gql`
  fragment SeoFields on PostTypeSEO {
    title
    metaDesc
    opengraphTitle
    opengraphDescription
    opengraphImage {
      sourceUrl
      altText
      mediaDetails {
        width
        height
      }
    }
    twitterTitle
    twitterDescription
  }
`;

export const DEPARTMENT_FIELDS = gql`
  fragment DepartmentFields on Department {
    id
    databaseId
    title
    slug
    excerpt
    content
    departmentHead
    departmentPhone
    departmentEmail
    departmentHours
    departmentAddress
    featuredImage {
      node {
        sourceUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
  }
`;

export const SERVICE_FIELDS = gql`
  fragment ServiceFields on CityService {
    id
    databaseId
    title
    slug
    excerpt
    content
    serviceCategories {
      nodes {
        name
        slug
      }
    }
  }
`;

export const POST_FIELDS = gql`
  fragment PostFields on Post {
    id
    databaseId
    title
    slug
    excerpt
    date
    content
    featuredImage {
      node {
        sourceUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
    categories {
      nodes {
        name
        slug
      }
    }
    author {
      node {
        name
      }
    }
  }
`;

// ─── Homepage Queries ──────────────────────────────────────────────────────────

export const GET_HOMEPAGE_DATA = gql`
  ${SERVICE_FIELDS}
  ${POST_FIELDS}
  query GetHomepageData {
    cityServices(first: 6) {
      nodes {
        ...ServiceFields
      }
    }
    posts(first: 3, where: { status: PUBLISH }) {
      nodes {
        ...PostFields
      }
    }
    generalSettings {
      title
      description
      url
    }
  }
`;

// ─── Departments ───────────────────────────────────────────────────────────────

export const GET_ALL_DEPARTMENTS = gql`
  ${DEPARTMENT_FIELDS}
  query GetAllDepartments {
    departments(first: 50) {
      nodes {
        ...DepartmentFields
      }
    }
  }
`;

export const GET_DEPARTMENT_BY_SLUG = gql`
  ${DEPARTMENT_FIELDS}
  query GetDepartmentBySlug($slug: ID!) {
    department(id: $slug, idType: SLUG) {
      ...DepartmentFields
    }
  }
`;

export const GET_ALL_DEPARTMENT_SLUGS = gql`
  query GetAllDepartmentSlugs {
    departments(first: 100) {
      nodes {
        slug
      }
    }
  }
`;

// ─── Services ─────────────────────────────────────────────────────────────────

export const GET_ALL_SERVICES = gql`
  ${SERVICE_FIELDS}
  query GetAllServices {
    cityServices(first: 100) {
      nodes {
        ...ServiceFields
      }
    }
    serviceCategories(first: 50) {
      nodes {
        name
        slug
        count
      }
    }
  }
`;

// ─── News / Posts ─────────────────────────────────────────────────────────────

export const GET_POSTS_PAGINATED = gql`
  ${POST_FIELDS}
  query GetPostsPaginated($first: Int, $after: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH }) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      nodes {
        ...PostFields
      }
    }
  }
`;

export const GET_POST_BY_SLUG = gql`
  ${POST_FIELDS}
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ...PostFields
    }
  }
`;

export const GET_ALL_POST_SLUGS = gql`
  query GetAllPostSlugs {
    posts(first: 1000, where: { status: PUBLISH }) {
      nodes {
        slug
      }
    }
  }
`;

// ─── Sitemap ──────────────────────────────────────────────────────────────────

export const GET_ALL_SLUGS_FOR_SITEMAP = gql`
  query GetAllSlugsForSitemap {
    posts(first: 1000, where: { status: PUBLISH }) {
      nodes {
        slug
        date
      }
    }
    departments(first: 100) {
      nodes {
        slug
      }
    }
    cityServices(first: 100) {
      nodes {
        slug
      }
    }
  }
`;

// ─── Settings ─────────────────────────────────────────────────────────────────

export const GET_SITE_SETTINGS = gql`
  query GetSiteSettings {
    generalSettings {
      title
      description
      url
    }
  }
`;
