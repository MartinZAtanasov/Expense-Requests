## Core Framework & Libraries

- **React** – Client-side rendering only; no SSR complexity
- **TypeScript** – Early error catching; more code for better stability
- **React Router** – Most popular routing library; simple and intuitive
- **Material-UI** – Ready-to-use components (tables, forms, lists); larger bundle size tradeoff
- **React Hook Form** – Simplifies form state; less boilerplate than vanilla React

## Folder structure

Feature-based structure co-locates all code related to a domain (components, hooks, types, etc.) in a single folder, improving maintainability, discoverability.

## Generic API Hooks (useGetFetchAPI & usePostFetchAPI)

Provide Apollo-inspired data fetching with cancellation, loading/error states, and type-safety. They reduce boilerplate and ensure consistency across domains. **Tradeoff:** custom solution requiring maintenance, lacking advanced caching/retry features found in industry standards like React Query.
