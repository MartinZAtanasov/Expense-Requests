## Server Architecture

### Core Framework & Libraries

- **Express** – Lightweight, unopinionated web framework; minimal overhead and easy to learn
- **TypeScript** – Early error catching; more code for better stability
- **Zod** – Schema validation with type inference; ensures runtime data correctness with compile-time safety
- **CORS** – Enables cross-origin requests during development; restricted in production

### Architecture Pattern: MVC-Style with Layered Structure

The server follows a **Layered Architecture** with clear separation of concerns, organized around the expenses domain:

### Key Files & Responsibilities

| File                       | Responsibility     | What It Does                                       |
| -------------------------- | ------------------ | -------------------------------------------------- |
| **expenses.routes.ts**     | HTTP Layer         | Defines endpoints, maps URLs to controllers        |
| **expenses.service.ts**    | Business Logic     | Workflow rules, status transitions, authorization  |
| **expenses.repository.ts** | Data Access        | CRUD operations on in-memory data                  |
| **expenses.validation.ts** | Validation         | Zod schemas for request/response validation        |
| **approver.strategy.ts**   | Strategy Pattern   | Defines approval rules (manager vs finance)        |
| **approver.service.ts**    | Strategy Execution | Executes the approver strategy with fallback logic |
| **expenses.model.ts**      | Types              | TypeScript interfaces for expense requests         |
| **data.ts**                | Seed               | Used to seed the initial data                      |

### Design Patterns Used

**1. Repository Pattern** (`expenses.repository.ts`)

- Abstracts all data access logic behind a clean interface
- Centralizes CRUD operations for expenses
- Makes swapping storage (in-memory → database) straightforward

**Cons:**

- Adds abstraction overhead for simple operations
- Can become a "god object" with too many methods
- May over-complicate simple CRUD operations
- Extra boilerplate code for each repository

**2. Chain of Responsibility** (`approver.service.ts`)

- **Primary pattern**: Handles approval by trying strategies in order
- If a strategy fails (error or no approver), chain continues
- Last strategy throws if no approver found
- Makes adding new approval steps easy (e.g., "CEO approval")

**Cons:**

- Harder to debug (flow jumps between handlers)
- Performance overhead from iterating chain
- Not obvious which handler handles a request without tracing
- Overkill for simple, linear approval flows

**3. Strategy Pattern** (`approver.strategy.ts`)

- **Secondary pattern**: Each chain link is a strategy
- Defines a family of approval algorithms (Manager vs Finance)
- Each strategy encapsulates its own rules
- Strategies are interchangeable (both implement `ApprovalStrategy`)

**Cons:**

- Increased number of classes (more files to manage)
- Clients must understand strategy differences
- Strategy selection adds complexity
- Overkill for simple, non-changing logic

**3. Service Layer** (`expenses.service.ts`)

- Encapsulates all business logic (workflow rules, validation, authorization)
- Orchestrates the Repository and Strategy patterns
- Controllers remain thin - only HTTP handling
- Single source of truth for expense workflow

**Cons:**

- Can become a "god object" if not careful
- May over-abstract simple operations
- Extra boilerplate for basic CRUD
- Can make simple changes feel heavy

**4. Validation Layer** (`expenses.validation.ts`)

- Zod schemas define validation rules
- Centralized validation with field-specific error messages
- Separate schemas for base vs submit (conditional fields only required on submit)
- Sanitization removes irrelevant fields based on form state

**Cons:**

- Zod adds learning curve for new developers
- Can get complex for deeply nested objects
- Schemas can become verbose and hard to read

### Pragmatic Simplicity: Users Module

While the expenses module employs multiple design patterns to handle complex workflow logic, the **users** module takes a deliberately simpler approach.
