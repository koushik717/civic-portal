// ─── WordPress / WPGraphQL Type Definitions ────────────────────────────────────

export interface MediaItem {
  sourceUrl: string;
  altText: string;
  mediaDetails?: {
    width: number;
    height: number;
  };
}

export interface FeaturedImage {
  node: MediaItem;
}

export interface Department {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  departmentHead?: string;
  departmentPhone?: string;
  departmentEmail?: string;
  departmentHours?: string;
  departmentAddress?: string;
  featuredImage?: FeaturedImage;
}

export interface ServiceCategory {
  name: string;
  slug: string;
  count?: number;
}

export interface CityService {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  serviceCategories: {
    nodes: ServiceCategory[];
  };
}

export interface PostCategory {
  name: string;
  slug: string;
}

export interface Post {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  date: string;
  featuredImage?: FeaturedImage;
  categories?: {
    nodes: PostCategory[];
  };
  author?: {
    node: {
      name: string;
    };
  };
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

export interface SeoFields {
  title?: string;
  metaDesc?: string;
  opengraphTitle?: string;
  opengraphDescription?: string;
  opengraphImage?: MediaItem;
  twitterTitle?: string;
  twitterDescription?: string;
}

export interface GeneralSettings {
  title: string;
  description: string;
  url: string;
}
