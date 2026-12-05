# Execution Plan

## Detailed Analysis Summary

### Change Impact Assessment
- **User-facing changes**: Yes - the entire store and admin interface is new
- **Structural changes**: Yes - new frontend, backend and database from scratch
- **Data model changes**: Yes - products, orders, order lines, statuses
- **API changes**: Yes - a new JSON API for products, cart totals, orders
- **NFR impact**: Low - local single-user app; stack and performance fixed by `docs/TECH_STACK.md`

### Risk Assessment
- **Risk Level**: Low (greenfield, no existing system to break, seed command restores data)
- **Rollback Complexity**: Easy (fresh code; `npm run seed` resets data)
- **Testing Complexity**: Moderate (unit tests, one e2e order test)

## Workflow Visualization

### Mermaid Diagram

```mermaid
flowchart TD
    Start(["User Request"])
    subgraph DEFINE["DEFINE PHASE"]
        WS["Workspace Scan<br/><b>COMPLETED</b>"]
        RA["Requirements Analysis<br/><b>COMPLETED</b>"]
        DP["Delivery Planning<br/><b>COMPLETED</b>"]
        US["User Stories<br/><b>SKIP</b>"]
        SD["Solution Design<br/><b>SKIP</b>"]
        WB["Work Breakdown<br/><b>SKIP</b>"]
    end
    subgraph DELIVER["DELIVER PHASE"]
        FD["Functional Design<br/><b>EXECUTE</b>"]
        IMPL["Implementation<br/><b>EXECUTE</b>"]
        BV["Build and Verify<br/><b>EXECUTE</b>"]
    end
    Start --> WS
    WS --> RA
    RA --> DP
    DP --> FD
    FD --> IMPL
    IMPL --> BV
    style WS fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style RA fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style DP fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style IMPL fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style BV fill:#4CAF50,stroke:#1B5E20,stroke-width:3px,color:#fff
    style US fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style SD fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style WB fill:#BDBDBD,stroke:#424242,stroke-width:2px,stroke-dasharray: 5 5,color:#000
    style FD fill:#FFA726,stroke:#E65100,stroke-width:3px,stroke-dasharray: 5 5,color:#000
    style Start fill:#CE93D8,stroke:#6A1B9A,stroke-width:3px,color:#000
    linkStyle default stroke:#333,stroke-width:2px
```

### Text Alternative

```
Phase 1: DEFINE
- Workspace Scan (COMPLETED)
- Codebase Analysis (SKIPPED - greenfield)
- Requirements Analysis (COMPLETED)
- User Stories (SKIP)
- Delivery Planning (COMPLETED)
- Solution Design (SKIP)
- Work Breakdown (SKIP)
Phase 2: DELIVER (one unit of work: web-shop)
- Functional Design (EXECUTE - lean)
- Non-Functional Requirements stages (SKIP - stack fixed)
- Infrastructure Design (SKIP - local app)
- Implementation (EXECUTE)
- Build and Verify (EXECUTE)
Phase 3: OPERATE (placeholder)
```

## Phases to Execute

### DEFINE PHASE
- [x] Workspace Scan (COMPLETED)
- [x] Codebase Analysis (SKIPPED - greenfield)
- [x] Requirements Analysis (COMPLETED)
- [x] User Stories - SKIP
  - **Rationale**: One owner and one customer type; requirements and acceptance are already fully specified in `docs/requirements.md`; Lean mode.
- [x] Delivery Planning (COMPLETED)
- [x] Solution Design - SKIP
  - **Rationale**: The stack, structure and page/component list are fixed by the steering files (`tech`, `structure`); no architectural choices remain.
- [x] Work Breakdown - SKIP
  - **Rationale**: One unit of work ("web-shop") - the whole required build, per the challenge's 90-minute budget.

### DELIVER PHASE (single unit: web-shop)
- [ ] Functional Design - EXECUTE (lean)
  - **Rationale**: New data models (products, orders, order lines) and business rules (shipping, stock, grade, battery) need one short design pass.
- [ ] Non-Functional Requirements - SKIP
  - **Rationale**: Stack fixed in `docs/TECH_STACK.md`; local single-user app; no performance/scalability work.
- [ ] Non-Functional Requirements Design - SKIP
  - **Rationale**: NFR stage skipped.
- [ ] Infrastructure Design - SKIP
  - **Rationale**: Runs locally with `npm run dev`; no infrastructure.
- [ ] Implementation - EXECUTE (ALWAYS)
  - **Rationale**: Build the app: skeleton with the four npm commands, backend (models, seed, rules, API), frontend (store pages, admin pages), tests.
- [ ] Build and Verify - EXECUTE (ALWAYS)
  - **Rationale**: Run `npm test`, fix failures, walk the 8 success criteria in `docs/requirements.md`.

### OPERATE PHASE
- [ ] Operate - PLACEHOLDER (out of scope for this challenge)

## Unit of Work: web-shop
- **Scope**: everything in `agentworks-docs/define/requirements/requirements.md`, required part only.
- **Build order inside Implementation**:
  1. Project skeleton: root `package.json`, workspaces, `pyproject.toml`, all four npm commands working
  2. Backend: SQLAlchemy models + DB, seed loader, rules (shipping, stock), routes, pytest tests
  3. Frontend: API client, Home (grid/search/filters), Product, Cart, Checkout, Confirmation
  4. Admin: Products (add/edit), Orders (table)
  5. E2E: Playwright order test; Vitest unit tests
- **Testing**: pytest (shipping + stock), Vitest, Playwright e2e.

## Estimated Timeline
- **Remaining stages**: 3 (Functional Design, Implementation, Build and Verify)
- **Estimated Duration**: ~60 minutes of the 90-minute budget (Implementation is the bulk)

## Success Criteria
- **Primary Goal**: `npm run dev` shows the shop; a customer can order end to end; the owner can manage products and orders.
- **Key Deliverables**: working app, tests, `SUBMISSION.md` (written at the end)
- **Quality Gates**: the 8 success criteria in `docs/requirements.md`; `npm test` green; no browser console errors.
