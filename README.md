# Cypress Framework

Minimal project with one API test and one UI test (prepared for Limestone Digital).

## Prerequisites
- Node.js 18+ and npm installed.

## Install
```bash
npm install
```

## How to run
- Headless: `npm run cy:run`
- Interactive runner: `npm run cy:open`

## Structure
- `cypress/e2e/api_test.cy.js`: request to jsonplaceholder with simple assertions.
- `cypress/e2e/ui_test.cy.js`: navigation to `example.cypress.io` and element check.
- `cypress.config.js`: basic config (baseUrl, video disabled).

