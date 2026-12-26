# MikSys — Development Roadmap & Guidelines

> **MikSys** is a web-based MikroTik management system designed to simplify and centralize RT/RW Net operations.

## Project Overview

| Information | Details |
|---|---|
| Project Name | MikSys |
| Platform | Website |
| Backend | Laravel |
| Frontend | React + Inertia.js |
| Styling | Tailwind CSS |
| Network Integration | MikroTik RouterOS API |
| Project Type | ISP / RT-RW Net Management System |

### Description

MikSys is a web-based MikroTik management system designed to manage RT/RW Net operations, including network monitoring, Hotspot and PPPoE management, customer management, billing, and payment administration.

---

# Development Roadmap

## Version 0.1.0 — Core Router Management

**Status: Alpha Testing / Closing Alpha**

Focus: Establishing the core integration between MikSys and MikroTik RouterOS.

- [x] MikroTik RouterOS API Integration
- [x] Dashboard Live Data Monitoring
- [x] Hotspot Profile Management
- [x] Hotspot User Management
- [x] PPPoE Profile Management
- [x] PPPoE Secret Management
- [ ] Bandwidth Management & Control
  - [ ] Review implementation
  - [ ] Resolve Git merge conflicts
  - [ ] Test bandwidth configuration consistency

**Milestone:** Complete core router management functionality and prepare for Alpha Test closure.

## Version 0.2.0 — ISP Management

**Status: In Development / Beta Preparation**

Focus: Expanding MikSys from router management into a complete ISP operational management system.

- [ ] Customer Management
  - [ ] Customer Registration
  - [ ] Customer Profile
  - [ ] Service Subscription
  - [ ] Customer-Service Association
- [ ] Payment & Invoice Management
  - [ ] Invoice Generation
  - [ ] Payment Recording
  - [ ] Payment Status Tracking
- [ ] Automated Management
  - [ ] Customer Data Synchronization
  - [ ] Subscription Monitoring
- [ ] Report Generation
  - [ ] Customer Reports
  - [ ] Payment Reports
  - [ ] Operational Reports

**Milestone:** Complete essential ISP business management functionality and prepare for Beta Testing.

## Version 0.3.0 — Network Operations & Automation

**Status: Technical Review / Pre-Release Preparation**

Focus: Centralizing network operations and automating customer service management.

- [ ] NOC Central (Network Operations Center)
  - [ ] Multi-Router Monitoring
  - [ ] Centralized Router Management
  - [ ] Network Status Overview
  - [ ] Router Health Monitoring
- [ ] Automatic Customer Suspension
  - [ ] Detect Unpaid Invoices
  - [ ] Automatic Service Suspension
  - [ ] Service Reactivation After Payment
- [ ] Automatic Customer Expiration
  - [ ] Subscription Expiration Detection
  - [ ] Automatic Service Deactivation
  - [ ] Expiration Notifications

**Milestone:** Prepare MikSys for its first stable release.

---

# Development Guidelines

## 1. Architecture & Structure

- Follow Laravel MVC architecture.
- Use Inertia.js as the bridge between Laravel and React.
- Keep controllers focused on request handling and response delivery.
- Move reusable business logic into dedicated Services.
- Avoid unnecessary code duplication.
- Separate network integration logic from business logic.

### MikroTik Integration Architecture

All communication with MikroTik routers must go through the dedicated integration layer.

```text
Page Controller
      |
      v
MikrotikController
      |
      v
MikrotikService
      |
      v
RouterOS API
      |
      v
MikroTik Router
```

Responsibilities:

- **MikrotikService:** Handles RouterOS API communication and raw data retrieval.
- **MikrotikController:** Handles data processing, translation, and normalization.
- **Page Controller:** Handles page-specific requirements and passes prepared data to Inertia.

Avoid making direct RouterOS API calls from page controllers.

## 2. Backend Coding Standards

- Follow PSR-12 coding standards.
- Use dependency injection wherever appropriate.
- Use Form Requests for complex validation.
- Use database transactions for operations involving multiple database changes.
- Implement proper exception handling.
- Keep business logic out of page controllers.
- Use descriptive naming for classes, methods, and variables.
- Avoid unnecessary database queries.

## 3. Frontend Coding Standards

- Use React Functional Components.
- Use named imports.
- Keep components modular and reusable.
- Use props to receive data from Inertia.
- Avoid putting complex business logic inside UI components.
- Use consistent naming conventions.
- Keep UI components separate from page-specific logic.

## 4. MikroTik Integration Rules

- All RouterOS communication must use MikrotikService.
- Normalize raw RouterOS responses before sending data to the frontend.
- Validate configuration changes before executing them.
- Handle connection failures and API exceptions properly.
- Never assume a configuration change succeeded without confirmation.
- Protect sensitive router credentials.
- Avoid unnecessary API requests.

## 5. Database & Data Management

Use the appropriate source of truth for each type of data.

| Data | Primary Source |
|---|---|
| Customer | MikSys Database |
| Invoice | MikSys Database |
| Payment | MikSys Database |
| Internet Package | MikSys Database |
| PPPoE Secret | MikroTik Router |
| Hotspot User | MikroTik Router |
| Active Connections | MikroTik Router |
| Router Resources | MikroTik Router |

Business data should be managed by MikSys, while router configuration and real-time network information should be managed through MikroTik.

## 6. Git Workflow

Use the following branch structure:

| Branch | Purpose |
|---|---|
| `main` | Stable production code |
| `dev` | Development integration |
| `feature/*` | New feature development |
| `fix/*` | Bug fixes |
| `release/*` | Release preparation |

### Git Rules

1. Never push unfinished development directly to `main`.
2. Develop new features in separate feature branches.
3. Merge completed features into `dev` through Pull Requests.
4. Resolve merge conflicts before merging.
5. Test changes after merging.
6. Only stable and tested code may be merged into `main`.

### Branch Naming Examples

```bash
feature/customer-management
feature/payment-invoice
feature/noc-central
fix/bandwidth-conflict
fix/hotspot-user-validation
release/0.2.0
```

## 7. Security & Reliability

- Encrypt sensitive router credentials.
- Validate all user inputs.
- Apply authorization and role-based permissions.
- Protect sensitive operations against unauthorized access.
- Implement proper logging and error handling.
- Use background jobs for long-running automation.
- Maintain backup and recovery procedures.

---

# Future Considerations

The following features are recommended for future development and are not part of the current release commitment.

- [ ] Audit Log
- [ ] Router Configuration Backup & Restore
- [ ] Role & Permission Management
- [ ] Notification System
- [ ] Automated Network Diagnostics
- [ ] Advanced Network Analytics

---

# Development Principles

MikSys development follows these principles:

1. **Maintainability** — Code must be easy to understand, maintain, and extend.
2. **Modularity** — Each component must have a clear responsibility.
3. **Reliability** — Network operations must handle errors and unexpected conditions.
4. **Security** — Router credentials and customer information must be protected.
5. **Scalability** — Architecture should support future multi-router and multi-customer operations.

---

**Project:** MikSys  
**Document:** Development Roadmap & Guidelines  
**Status:** Active Development
