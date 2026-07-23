import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import type { DocumentNode } from "@apollo/client";

const GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL ||
  "http://localhost:8080/graphql";

// Server-side Apollo Client (used in RSC / generateMetadata)
export function getClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: GRAPHQL_ENDPOINT,
      fetch,
    }),
    cache: new InMemoryCache(),
    defaultOptions: {
      query: {
        fetchPolicy: "no-cache",
      },
    },
  });
}

// Typed query helper — avoids needing `as any` at every call site
// Apollo v4 returns `ApolloQueryResult<unknown>` without codegen; this wrapper
// casts to the generic T for convenience.
export async function queryWP<T = Record<string, unknown>>(
  query: DocumentNode,
  variables?: Record<string, unknown>
): Promise<T> {
  const result = await getClient().query({ query, variables });
  return result.data as T;
}
