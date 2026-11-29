# Arctis ColdLink operator portal

An Angular 14 fleet-operations workspace with mock sign-in, observable telemetry,
unit detail, alarm acknowledgment, site editing, and notification preferences.
It runs locally without a backend or real credentials; site edits last until reload.

## Run locally

Use Node.js 16.20 and npm for this historical CLI workspace. Use a current Chrome
or Chromium executable for the headless Karma tests.

    npm ci
    npm run build
    npm test -- --watch=false --browsers=ChromeHeadless
    npm start

Open http://localhost:4200. Use a fictional email and any four-character password
to sign in. Never enter a real password. This is a migration fixture, not a
production application.

## Migration baseline

The lockfile resolves Angular 14.3, Angular CLI 14.2, TypeScript 4.7,
RxJS 7.5, and Zone.js 0.11. The production build and Karma/Jasmine tests
both run through Angular CLI.

- Application bootstrapped by AppModule, with four lazy NgModule feature areas:
  authentication, fleet, operations, and settings.
- Constructor dependency injection, class-based route guard and resolver, and
  HttpClientModule with a class-based interceptor.
- Decorator inputs and outputs, structural directives, and untyped reactive forms.
- Lifecycle hooks and RxJS subscriptions disposed through takeUntil.

These are deliberate starting points for an Angular 14 to 21 migration, not
recommendations for a new Angular project.
