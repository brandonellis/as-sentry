---
description: Comprehensive PR review & testing workflow for AS-Sentry multi-tenant platform using parallel specialized agents
---

# Final Review - Comprehensive PR Review & Testing for AS-Sentry

## Step 0: Determine Review Pass

Before starting, check the git history to determine if this is a follow-up review:

```bash
git log --oneline -10 | grep -i "Co-Authored-By: Claude"
```

- **First pass**: No recent Claude co-authored commits on this branch, or the Claude commits are from a different feature.
- **Follow-up pass**: Recent Claude co-authored commits exist from a previous /final-review run on this same feature.

```
/final-review
```

If this is a follow-up pass:
- Note this in the summary as "Review Pass #2" (or #3, etc.)
- Tell the review agents to check git history to understand WHY recent changes were made before suggesting reversals
- Be more conservative with changes - the previous pass already applied significant improvements
- Focus agents on catching issues introduced BY the previous review, not re-litigating decisions already made

## Step 1: Create or Update the PR

First, check which branch you're on:
- If on main: Create a new feature branch with a descriptive name based on the changes (e.g., feature/add-user-metrics, fix/dashboard-loading, feature/tenant-isolation-fix), then commit the changes to that branch.
- If already on a feature branch: Continue with existing branch.

Then handle the PR:
- If a PR doesn't exist for this branch, create one with a clear title and description summarizing the changes.
- If a PR already exists, push any uncommitted changes to it.

## Step 2: Launch Four Review Agents in Parallel

Use the Task tool to launch these four agents simultaneously.
Important context for all agents: If this is a follow-up pass, include in each agent's prompt:
- "Check git log to see recent commits and their messages before making recommendations"
- "If a pattern looks intentional based on recent commit messages, don't recommend reversing it without strong justification"
- "Focus on issues that may have been INTRODUCED by recent changes, not re-reviewing the entire file"

### Agent 1: Codebase Consistency Reviewer

Review the code changes with these focuses:
- Are we duplicating logic that already exists elsewhere in the codebase? Search for similar patterns, helper methods, or services that we should be using instead.
- Are there other places in the codebase with similar situations where this same logic/fix should be applied? We don't want inconsistency.
- Check for opportunities to consolidate with existing utilities, concerns, or services.
- For Laravel: Check if we're following existing patterns in controllers, models, services, and repositories.
- For React: Verify we're using existing components, hooks, and context providers consistently.
- For multi-tenancy: Ensure tenant-aware patterns are consistent across the codebase.

### Agent 2: SOLID & Clean Code Reviewer

Review the code changes through the lens of Clean Code principles:
- **Single Responsibility**: Are classes/methods doing one thing?
- **Open/Closed**: Can we extend without modifying?
- Look for opportunities to replace conditionals with polymorphism or strategy patterns
- Identify deeply nested if statements that could be flattened or extracted
- Flag long methods that should be decomposed
- Check for proper abstraction levels
- For Laravel: Controllers should be thin, business logic in services, models focused on data access.
- For React: Components focused on single concerns, custom hooks for reusable logic.
- For PHP: Use dependency injection, avoid static methods where possible.
- For JavaScript/TypeScript: Prefer functional patterns, pure functions when appropriate.

### Agent 3: Defensive Code Auditor

Review for overly defensive code that could hide real issues:
- Rescue blocks that swallow exceptions silently
- Fallback values that mask nil errors we'd want to know about
- Safe navigation (?.) chains that hide broken assumptions
- Empty array/hash fallbacks that hide missing data
- Conditional checks that prevent useful error logs from being raised
- Any pattern that would make debugging harder in production
- For Laravel: Avoid try/catch that logs and continues without proper error handling.
- For React: Avoid default props that mask missing data issues.
- For multi-tenancy: Ensure tenant validation failures are properly surfaced, not silently bypassed.

### Agent 4: Rules Compliance Checker

Review for adherence to AS-Sentry's development rules:
- **Frontend Rules**: PropTypes usage, Ant Design components first, SCSS in assets folder, Context API for state, custom hooks in hooks folder
- **Website Rules**: SEO meta tags complete, alt text on images, semantic HTML, Core Web Vitals optimization, structured data implementation
- **Laravel Rules**: No hardcoded config values, proper eager loading, soft deletes where appropriate, commands in app/Console/Commands
- **Mobile Rules**: Styles in src/styles folder, component-specific .styles.js files
- **UI/UX Standards**: 4.5:1 color contrast, 44x44px touch targets, loading states, proper error feedback
- Check for violations of the rules defined in /.windsurf/rules/

## Step 3: Reconcile and Apply Fixes

When the four agents return their recommendations:
1. **Apply most recommendations** - If you're on the fence, do it. This is a multi-developer project so consider scope, but prioritize code quality.

2. **Handle conflicts intelligently** - If Agent 1 says "use existing method X" and Agent 2 says "extract to new method Y", prefer using existing code (Agent 1) to keep the codebase DRY.

3. **Rules Compliance Priority** - Agent 4's rules compliance recommendations should be given high priority as they ensure consistency across the entire codebase.

4. **Track what you skip** - Only skip if you're genuinely confident it's wrong for this codebase. Note these for the summary.

5. **On follow-up passes, aim for convergence** - If agents are only finding minor issues or suggesting stylistic preferences, note this in the summary. The goal is to converge, not to endlessly refactor. If changes from this pass are minimal, recommend that the user proceed without another review pass.

## Step 4: Comprehensive Testing

Run ALL of these that apply to the changes:

### 4a. Laravel Backend Tests
```bash
# From as-sentry-platform/laradock directory
docker-compose exec workspace php artisan test

# Run specific test file
docker-compose exec workspace php artisan test tests/Feature/YourTest.php

# Run tests with coverage
docker-compose exec workspace php artisan test --coverage
```

### 4b. React Frontend Tests
```bash
# From as-sentry-client directory
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- YourComponent.test.js
```

### 4c. React Native Tests
```bash
# From as-sentry-mobile directory
npm test

# Run tests on specific file
npm test -- YourComponent.test.js
```

### 4d. Multi-Tenancy Specific Tests
```bash
# Ensure tenant isolation tests pass
docker-compose exec workspace php artisan test --filter=TenantIsolation

# Test tenant-specific functionality
docker-compose exec workspace php artisan test --filter=TenantSpecificFeature
```

### 4e. Integration Tests
```bash
# Test API endpoints with proper tenant context
docker-compose exec workspace php artisan test tests/Feature/Api/

# Test frontend-backend integration
cd as-sentry-client && npm run test:integration
```

### 4f. Browser Testing (if applicable)
```bash
# Run Playwright tests
cd as-sentry-client && npx playwright test

# Run specific test
npx playwright test tests/your-feature.spec.js
```

### 4g. Code Quality Checks
```bash
# Laravel PHPStan analysis
docker-compose exec workspace ./vendor/bin/phpstan analyse

# Frontend linting
cd as-sentry-client && npm run lint
cd as-sentry-central && npm run lint

# Type checking
cd as-sentry-client && npm run type-check
```

### 4h. Rules Compliance Check
```bash
# Run rules compliance checker
./infrastructure/scripts/check-rules-compliance.sh

# Manual verification of critical rules:
# - Frontend: PropTypes, Ant Design usage, SCSS location
# - Website: SEO meta tags, alt text, semantic HTML
# - Backend: No hardcoded values, proper eager loading
# - Mobile: Style files in correct location
```

## Step 5: Push Final Changes

1. Commit all applied fixes with a clear commit message:
   ```
   fix: Apply code review recommendations
   
   - Consolidate duplicate logic in UserService
   - Extract complex validation to dedicated class
   - Remove overly defensive error handling
   - Add proper tenant isolation tests
   ```

2. Push changes to the PR branch:
   ```bash
   git push origin feature/your-branch-name
   ```

3. Update PR description with a summary of changes made during review.

## Step 6: Final Summary

Provide a comprehensive summary:

### Review Pass
- First pass or follow-up pass number
- Total files changed
- Lines added/removed

### Changes Applied
List major categories of changes applied:
- Code consolidation and DRY improvements
- SOLID principle enhancements
- Defensive code removal
- Test coverage additions
- Multi-tenancy improvements

### Recommendations Skipped
List any recommendations that were intentionally skipped with brief justification:
- "Skipped extracting class X - would break existing API contract"
- "Skipped pattern Y - planned for separate refactor"

### Test Coverage
- Which tests were run
- Any tests that failed and how they were fixed
- Coverage improvements made
- Rules compliance check results and violations fixed

### Unable to Test
Note any tests that couldn't be run and why:
- "Browser tests skipped - requires staging environment"
- "Multi-tenant load tests skipped - requires dedicated test tenant"

### Another Pass Needed?
Recommend whether another review pass is needed:
- "No - agents found only minor stylistic issues"
- "Yes - significant architectural changes introduced"
- "Maybe - consider another pass after feature is complete"

## Stack-Specific Considerations

### Laravel Backend
- Always run migrations in tests, never use RefreshDatabase trait
- Ensure all queries use tenant-aware patterns
- Validate proper eager loading to avoid N+1 queries
- Check that soft deletes are used where appropriate
- Verify environment variables are accessed through config()

### React Frontends
- Ensure components use proper TypeScript types
- Verify Context API is used for deep state passing
- Check that API calls use async/await patterns
- Validate SCSS is used for component-specific styling
- Ensure proper error boundaries are in place

### React Native
- Verify styles are in separate .styles.js files
- Check platform-specific code is properly organized
- Ensure proper navigation patterns are used

### Multi-Tenancy
- All database operations must be tenant-aware
- Test tenant isolation thoroughly
- Verify no cross-tenant data leakage
- Check that tenant-specific configurations are respected

### Infrastructure
- Docker commands must be run from laradock directory
- Ensure all services are properly connected
- Verify logging follows the structured JSON format for Fluent Bit
