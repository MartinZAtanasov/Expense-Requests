# Expense Request System - Notes

## How to Run

### Prerequisites

- Node.js (v22) / nvm
- npm or yarn

### Installation & Run

1. Clone the repository
2. Install dependencies and run for both server and client:

```bash
# Use the correct node version
nvm use

# Install server dependencies and run
cd server
npm install && npm run dev

# Install client dependencies and run
cd ../client
npm install && npm start
```

## Design Choices & Tradeoffs

### Architecture

- Monorepo structure with separate server and client directories
- REST API with Express.js backend
- React frontend
- TypeScript across the entire stack for type safety

### Client

- Refer to client [README.MD](./client/README.MD)

### Server

- Refer to server [README.MD](./server/README.MD)

## AI Usage: Ideas, Not Code

Used AI as a thought partner for high-level design discussion. Validated architectural decisions (e.g., "Is Chain of Responsibility appropriate here?"). Explored tradeoffs between different patterns. Discussed edge cases I might have missed.

I used AI for code generation on:

- Zod validation schema (initial)
- Type iterfaces based on the raw seed data
- Documentation

## What is tested

- User can access only expenses if he is requester or approver
- Only requester can update and submit his expenses
- Already submitted or approved expense cant be updated
- Only assigned approver can approve
- On expense submit the user's manager gets to be the approver if exists / If the user has no manager then it gets to be a finance user
- Return error If the requester ends to be the approver
- Returns error if no approver is found
- Submit validations with required fields as the task states
