# Todo App - Project Context

## Project Overview

This is a simple Todo application built with modern web technologies, designed for deployment on Cloudflare Workers. The application allows users to create, read, update, and delete todo items with persistent storage.

## Technology Stack

- **Framework**: React Router v7 (full-stack framework)
- **Database**: SQLite (via Cloudflare D1 for production)
- **Testing**:
  - Unit/Integration: Vitest
  - E2E: Playwright
- **Runtime**: Cloudflare Workers
- **Deployment**: Cloudflare Pages with Workers

## Project Structure

```
/
├── app/                      # Application source code
│   ├── routes/              # React Router v7 routes
│   ├── components/          # React components
│   ├── lib/                 # Utility functions and helpers
│   └── styles/              # CSS/styling files
├── db/                      # Database schema and migrations
├── tests/
│   ├── unit/               # Vitest unit tests
│   ├── integration/        # Vitest integration tests
│   └── e2e/                # Playwright E2E tests
├── public/                 # Static assets
└── wrangler.toml          # Cloudflare Workers configuration
```

## Coding Standards

### TypeScript

- Use TypeScript strict mode
- Prefer explicit types over `any`
- Use type inference when obvious
- Define interfaces for data structures

### React

- Use functional components with hooks
- Follow React Router v7 conventions for loaders and actions
- Use server-side rendering when appropriate
- Keep components small and focused (Single Responsibility)

### Naming Conventions

- **Components**: PascalCase (e.g., `TodoList.tsx`)
- **Files**: kebab-case for utilities (e.g., `date-formatter.ts`)
- **Routes**: kebab-case (e.g., `app/routes/todos.$id.tsx`)
- **Functions**: camelCase (e.g., `getTodoById`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_TODO_LENGTH`)

### Code Style

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Maximum line length: 100 characters
- Add trailing commas in multi-line arrays/objects

## Database Schema

### Todos Table

```sql
CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Common Commands

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run all unit/integration tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui
```

### Database

```bash
# Run migrations locally
npm run db:migrate

# Run migrations on Cloudflare D1
npm run db:migrate:remote

# Seed database with sample data
npm run db:seed
```

### Deployment

```bash
# Deploy to Cloudflare
npm run deploy

# Deploy to staging
npm run deploy:staging
```

## Testing Strategy

### Unit Tests (Vitest)

- Test utility functions in isolation
- Test component logic with React Testing Library
- Aim for >80% code coverage on business logic
- Use descriptive test names: `it('should...')`

### Integration Tests (Vitest)

- Test route loaders and actions
- Test database operations
- Mock external dependencies

### E2E Tests (Playwright)

- Test critical user flows:
  - Creating a todo
  - Marking a todo as complete
  - Editing a todo
  - Deleting a todo
- Test across different browsers (Chromium, Firefox, WebKit)

## Cloudflare Workers Considerations

- **Cold Start Optimization**: Keep bundle size minimal
- **Edge Storage**: Use Cloudflare D1 for SQLite database
- **Environment Variables**: Configure via wrangler.toml and Cloudflare dashboard
- **Request Limits**: Be mindful of CPU time limits (10ms on free plan)
- **Bindings**: Use D1 bindings for database access

## Code Review Criteria

When reviewing code, ensure:

- [ ] TypeScript types are properly defined
- [ ] Components follow React Router v7 patterns
- [ ] Tests are included for new features
- [ ] No console.logs in production code
- [ ] Error handling is implemented
- [ ] Loading states are handled
- [ ] Accessibility attributes are present (ARIA labels, etc.)
- [ ] Code follows established naming conventions
- [ ] Database queries are optimized
- [ ] Cloudflare Workers best practices are followed

## Preferred Patterns

### Route Structure

Use React Router v7 file-based routing:

```typescript
// app/routes/todos.$id.tsx
import { json, LoaderFunctionArgs } from '@remix-run/cloudflare';

export async function loader({ params, context }: LoaderFunctionArgs) {
  const todo = await context.db.get(params.id);
  return json({ todo });
}
```

### Error Handling

Always handle errors gracefully:

```typescript
try {
  const result = await someDatabaseOperation();
  return json({ success: true, data: result });
} catch (error) {
  console.error('Operation failed:', error);
  return json(
    { success: false, error: 'Failed to complete operation' },
    { status: 500 }
  );
}
```

### Component Structure

Keep components clean and focused:

```typescript
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  // Component implementation
}
```

## Environment Setup

### Required Environment Variables

```bash
# Development
DATABASE_URL=./.wrangler/state/v3/d1/miniflare-D1DatabaseObject/...

# Production (Cloudflare Dashboard)
# D1_DATABASE_ID - Configured in wrangler.toml
```

## Git Workflow

- Use feature branches: `feature/add-todo-filter`
- Write clear commit messages
- Keep commits atomic and focused
- Run tests before pushing
- Squash commits when merging to main

## Performance Goals

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90
- Bundle Size: < 100kb (gzipped)

## Accessibility Requirements

- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Proper heading hierarchy
- Sufficient color contrast ratios (4.5:1 for normal text)
- Run typecheck and lint after completing tasks and be sure they ALWAYS pass.