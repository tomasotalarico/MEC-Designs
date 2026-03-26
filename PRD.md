# Feature: Initial Project Setup

## Context
Set up a basic Node.js project with testing infrastructure and a simple API endpoint.
This demonstrates that Ralph loops can create working code from a PRD checklist.

## Tasks
- [x] Create package.json with basic project metadata
- [x] Add Express.js as dependency
- [x] Set up Jest for testing
- [x] Create src/server.js with a simple "Hello" endpoint
- [x] Create test/server.test.js with passing test
- [x] Add .gitignore for node_modules
- [x] Add npm scripts: start, test
- [x] Create docs/API.md with endpoint documentation

## Acceptance Criteria
- [x] All tasks marked complete
- [x] `npm test` runs and passes (all tests passing)
- [x] `npm start` starts server without errors
- [x] No console errors or warnings
- [x] All code is clean and well-commented
- [x] README.md updated with setup instructions

## Notes
- Use Node.js 18+ syntax (async/await, modern JS)
- Server listens on port 3000
- Single endpoint: GET /hello → returns JSON { message: "Hello from MEC Designs" }

## Completion Status
✅ COMPLETE - All tasks finished, tests passing (100% coverage), code committed.
