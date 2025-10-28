---
trigger: always_on
description:
globs:
---

# Evencho - Global Development Rules

## 🏗️ ARCHITECTURE

- **Clean Architecture**: domain → application → infrastructure → presentation
- **Feature-based structure**: Group by feature (events, auth, user), not by file type
- **Tech Stack**: Next.js 16, React 19, TailwindCSS, PostgreSQL, Better Auth, tRPC
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Better Auth

## 📁 PROJECT STRUCTURE

src/
├── core/                    # 🎯 DOMAIN LAYER
│   ├── interfaces/         # Repository contracts
│   ├── schemas/            # Zod validation & DTOs
│   ├── useCases/           # Business logic
│   └── constants.ts        # Domain constants
├── data/                   # 📦 DATA LAYER
│   ├── datasource/         # Database operations
│   ├── repositories/       # Repository implementations
│   ├── models/             # Database models
│   ├── mappers/            # Model ↔ DTO transformations
│   └── drizzle/            # Drizzle ORM schema & client
├── components/             # 🎨 REACT COMPONENTS
│   ├── ui/                # Shared UI components (Button, Input, Card, etc.)
│   └── features/          # Feature-specific components (events, auth, user, etc.)
├── hooks/                  # 🔗 CUSTOM REACT HOOKS
├── providers/              # 🧭 REACT CONTEXT PROVIDERS
├── server/                 # 🚀 SERVER LAYER
│   └── trpc/               # tRPC routers & procedures
└── app/                    # 🌐 NEXT.JS APP ROUTER
    ├── (auth)/             # Public routes (login, register)
    └── (app)/              # Protected routes (dashboard, events, profile)

## 📝 CORE DEVELOPMENT RULES

- **TypeScript**: Strict mode, no `any` types, explicit return types
- **Functions**: Arrow functions only, no regular functions
- **Validation**: Zod schemas for ALL data validation
- **Architecture**: Business logic in use cases, NOT repositories
- **Data Flow**: DTOs for external interfaces, never expose models
- **Components**: Small, focused, composition over inheritance

## 🎪 EVENCHO DOMAIN CONTEXT

- **Core Entities**: Events, Attendees, Users, Organizations
- **Key Features**: Event creation, ticketing, QR check-in, email blasts, analytics
- **User Roles**: Organizers, Attendees, Admins

## 🧠 DEVELOPMENT PRINCIPLES

### 🔄 DRY (Don't Repeat Yourself)

- **Extract repeated logic** into shared utilities, hooks, or components
- **Create reusable abstractions** for common patterns
- **Centralize business logic** in use cases, not scattered across components

```typescript
// ❌ Bad: Repeated validation logic
const validateEvent = (event: any) => {
  if (!event.title) throw new Error("Title required");
  if (event.price < 0) throw new Error("Price must be positive");
};

const validateAttendee = (attendee: any) => {
  if (!attendee.email) throw new Error("Email required");
  if (attendee.eventId) throw new Error("Event ID required");
};

// ✅ Good: Extracted validation schemas
export const eventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number().min(0, "Price must be positive"),
});

export const attendeeSchema = z.object({
  email: z.string().email("Valid email required"),
  eventId: z.string().min(1, "Event ID required"),
});

🏗️ SOLID Principles

Single Responsibility: Each class/function has one reason to change

Open/Closed: Open for extension, closed for modification

Liskov Substitution: Subtypes must be substitutable for base types

Interface Segregation: Many specific interfaces better than one general

Dependency Inversion: Depend on abstractions, not concretions

// ✅ Good: Dependency injection for testability
export const createEvent = (eventRepository: IEventRepository) => {
  return async (userId: string, input: CreateEventDto): Promise<EventDto> => {
    // Business logic here
    return eventRepository.createEvent(userId, input);
  };
};

// ✅ Good: Single responsibility
class EventDatasource {
  // Only handles database operations
  async createEvent(data: CreateEventModel): Promise<EventModel> {
    return this.db.insert(events).values(data).returning();
  }
}

class EventRepository {
  // Only orchestrates datasource and mappers
  async createEvent(userId: string, input: CreateEventDto): Promise<EventDto> {
    const model = await this.datasource.createEvent({ ...input, userId });
    return this.mapper.toDto(model);
  }
}

💡 KISS (Keep It Simple, Stupid)

Prioritize simple solutions that work

Avoid over-engineering and premature abstraction

Choose clarity over cleverness

// ❌ Bad: Over-engineered validation
const isValidEventStatus = (status: string): boolean => 
  ['draft', 'published', 'cancelled']
    .reduce((acc, s) => acc || status === s, false);

// ✅ Good: Simple and clear
const isValidEventStatus = (status: string): boolean => 
  status === 'draft' || status === 'published' || status === 'cancelled';

// Even better: Use Zod enum
export const eventStatusSchema = z.enum(['draft', 'published', 'cancelled']);

✅ CODE QUALITY & MAINTAINABILITY

📖 Readability

    Self-documenting code: Use descriptive names that reveal intent

    Clear function purposes: Each function should do one thing well

    Expressive variable names: Avoid abbreviations and single letters

typescript

// ❌ Bad: Unclear names
const proc = (d: any) => d * 1.1;
const usrEvts = await getEvts(usrId);

// ✅ Good: Self-documenting
const calculateTicketPriceWithTax = (basePrice: number): number => basePrice * 1.1;
const userEvents = await getEventsByUserId(userId);

🏛️ Structure & Consistency

    Follow existing patterns in the codebase

    Maintain architectural boundaries between layers

    Consistent file organization across features

typescript

// ✅ Consistent across all features
// core/useCases/events/createEvent.ts
export const createEvent = (repository: IEventRepository) => {
  return async (userId: string, input: CreateEventDto): Promise<EventDto> => {
    // Pattern: validate → business logic → repository call
    const validatedData = createEventSchema.parse(input);
    // Business logic here
    return repository.createEvent(userId, validatedData);
  };
};

// data/repositories/EventRepository.ts
export class EventRepository implements IEventRepository {
  constructor(private datasource: EventDatasource) {}
  
  async createEvent(userId: string, input: CreateEventDto): Promise<EventDto> {
    // Pattern: model creation → datasource call → mapping
    const model = this.mapper.toModel(input, userId);
    const result = await this.datasource.createEvent(model);
    return this.mapper.toDto(result);
  }
}

🚀 Production Ready

    Robust error handling for all edge cases

    Graceful degradation when features are unavailable

    Comprehensive validation of all inputs

    Proper error messages for users and developers

typescript

// ✅ Production-ready error handling
export const registerAttendee = (attendeeRepository: IAttendeeRepository) => {
  const useCase = async (input: RegisterAttendeeDto): Promise<AttendeeDto> => {
    try {
      const validatedData = registerAttendeeSchema.parse(input);
      
      // Check event capacity
      const event = await eventRepository.getEventById(validatedData.eventId);
      if (!event) {
        throw new NotFoundError(`Event ${validatedData.eventId} not found`);
      }
      
      if (event.maxAttendees && event.attendeeCount >= event.maxAttendees) {
        throw new CapacityError(`Event ${event.title} is at full capacity`);
      }
      
      return await attendeeRepository.registerAttendee(validatedData);
      
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError('Invalid attendee data', error.errors);
      }
      throw error;
    }
  };
};

🚫 STRICT CONSTRAINTS
🔒 TypeScript Strictness

    No any types - ever

    Explicit typing for all variables, parameters, and return types

    Leverage TypeScript fully with interfaces, generics, and advanced types

typescript

// ❌ Absolutely forbidden
const data: any = getSomeData();
const process = (input: any) => { /* ... */ };

// ✅ Required
const event: EventDto = await getEventById(eventId);
const processEvent = (input: ProcessEventInput): ProcessEventResult => {
  // Implementation
};

🗑️ Comment Policy

    Remove all trivial comments that state the obvious

    Only add comments for non-obvious business logic or complex algorithms

    Comments should explain WHY, not WHAT

typescript

// ❌ Remove: Trivial comments
// Increment the counter
counter++;

// Set the user name
user.name = name;

// ✅ Keep: Explains complex business logic
// Calculate dynamic pricing based on demand and time until event
// Higher demand and closer dates increase price by 10-50%
const priceMultiplier = 1 + (demandFactor * 0.3) + (timeFactor * 0.2);
const finalPrice = basePrice * Math.min(priceMultiplier, 1.5);

// ✅ Keep: Explains workaround for known issue
// Temporary fix for timezone issue in Safari
// TODO: Replace with proper timezone handling when Safari fixes Date parsing
const parsedDate = new Date(dateString.replace(' ', 'T') + 'Z');

📋 Complex Change Protocol

    Provide concise summary before presenting complex refactoring

    Explain the approach and benefits clearly

    Ensure drop-in replacement that maintains all existing functionality

text

## 🔄 REFACTORING APPROACH: Event Registration System

**Problem**: Current registration logic is scattered across components with repeated validation.

**Solution**: 
1. Extract validation into shared Zod schemas
2. Move business logic to dedicated use case
3. Create reusable registration hooks
4. Maintain all existing API contracts

**Benefits**:
- Single source of truth for registration rules
- Better testability of business logic
- Consistent validation across all registration points
- No breaking changes to existing functionality

🚫 ANTI-PATTERNS

    No business logic in repositories or components

    No models exposed outside data layer

    No trivial comments

    No repeated code (DRY principle)

    No regular function syntax

    No any types under any circumstances

    No clever but unreadable solutions

    No breaking existing patterns without justification

🎯 SUMMARY: Production-Ready Code Checklist

    DRY Applied: No repeated logic, shared utilities used

    SOLID Followed: Proper abstractions, dependency injection

    KISS Maintained: Simple solutions, no over-engineering

    Readable: Self-documenting code, clear names

    Structured: Follows existing patterns, consistent organization

    Production Ready: Handles edge cases, proper error handling

    TypeScript Strict: No any, explicit types, full TS power

    Comments Appropriate: No trivial comments, only non-obvious logic explained

    Drop-in Replacement: Maintains all existing functionality

    Direct Solution: Solves the exact problem without scope creep