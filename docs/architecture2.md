# sample-odoo Brownfield Enhancement Architecture

## 1. Introduction

This document outlines the architectural approach for enhancing the Odoo v19 platform with a **Calculator Module**. Its primary goal is to serve as the guiding architectural blueprint for AI-driven development of the new feature while ensuring seamless integration with the existing Odoo system.

**Relationship to Existing Architecture:**
This document defines how the new calculator components will integrate with the core Odoo system. It will adhere to Odoo's established module development patterns to maintain consistency.

### Existing Project Analysis

#### Current Project State
-   **Primary Purpose:** Odoo is a comprehensive suite of open-source business management applications, functioning as a full-scale ERP.
-   **Current Tech Stack:** Python (backend), PostgreSQL (database), and a frontend built with JavaScript (OWL Framework), XML, and SCSS.
-   **Architecture Style:** A monolithic application with a highly modular architecture, allowing for the addition of new features via self-contained "addon" modules.
-   **Deployment Method:** A Docker-based deployment using `docker-compose`, as referenced by the `odoo_dev_project` structure.

#### Available Documentation
-   `docs/prd2.md` (Product Requirements Document)
-   `docs/brief.md` (Project Brief)

#### Identified Constraints
-   The solution must be built as a standard Odoo 19 addon.
-   The architecture must adhere to Odoo's established patterns for module development.
-   The final product must be deployable within the existing Docker-based infrastructure.

### Change Log
| Date | Version | Description | Author |
|---|---|---|---|
| 2025-12-09 | 1.0 | Initial draft created | Winston, Architect |

## 2. Enhancement Scope and Integration Strategy

### Enhancement Overview
-   **Enhancement Type:** New Feature Module
-   **Scope:** A self-contained calculator application, accessible from the main Odoo user interface. The scope is fully defined by the Epics and Stories within `docs/prd2.md`.
-   **Integration Impact:** **Low**. The module is designed to be self-contained and will not modify existing Odoo database models or core business logic.

### Integration Approach
-   **Code Integration Strategy:** The calculator will be encapsulated as a new addon module named `sample_odoo_calculator`.
-   **Database Integration:** **None**. The calculator feature is stateless and does not require its own database models.
-   **API Integration:** The frontend OWL component will communicate with the backend Python logic via Odoo's built-in authenticated RPC mechanism.
-   **UI Integration:** The module will add a new top-level menu item which triggers a client action, responsible for rendering the main calculator OWL component.

### Compatibility Requirements
-   **Database Schema Compatibility:** **Required**. The module must not introduce any breaking changes to the existing Odoo database schema.
-   **UI/UX Consistency:** **Required**. All new UI components must adopt the styling and interaction patterns of the standard Odoo 19 Web Client.
-   **Performance Impact:** The module's impact on the overall performance of the Odoo instance should be negligible.

## 3. Tech Stack

### Existing Technology Stack
| Category | Current Technology | Version | Usage in Enhancement |
|---|---|---|---|
| Backend Language | Python | ~3.10 | All backend logic for calculations. |
| Backend Framework | Odoo | 19.0 | Core framework for the entire module. |
| Frontend Language | JavaScript | ES6+ | All client-side UI logic and event handling. |
| Frontend Framework | Odoo Web Library (OWL) | ~2.0 | Building all UI components. |
| UI Definition | XML | 1.0 | Defining component templates and views. |
| Database | PostgreSQL | 15+ | Not directly used by the module. |
| Deployment | Docker | latest | Containerizing the Odoo environment. |
| Backend Testing | unittest (Python) | N/A | For testing the calculation logic. |

### New Technology Additions
There are **no new technologies** being added to the project.

## 4. Data Models and Schema Changes
Not applicable. The calculator module is stateless and introduces no new data models, nor does it modify any existing Odoo models. The database schema will not be altered.

## 5. Component Architecture

### New Components

#### `sample_odoo_calculator.CalculatorClientAction`
- **Responsibility:** An `ir.actions.client` XML record that serves as the entry point for the frontend application. It links the Odoo menu item to the main OWL component.
- **Integration Points:** Referenced by the `ir.ui.menu` record. Its `tag` attribute will point to the OWL component to be mounted.
- **Technology Stack:** XML

#### `sample_odoo_calculator.CalculatorComponent`
- **Responsibility:** The main OWL component for the calculator. It will manage the application's state (current display, operator, etc.), handle user interactions (button clicks), and make RPC calls to the backend for calculation logic.
- **Integration Points:** Mounted by the `CalculatorClientAction`. Makes RPC calls to the `CalculatorController`.
- **Dependencies:** Odoo Web Library (OWL).
- **Technology Stack:** JavaScript (ES6+), OWL, XML (for the template).

#### `sample_odoo_calculator.CalculatorController`
- **Responsibility:** A Python class that inherits from `odoo.http.Controller`. It exposes an authenticated HTTP endpoint that will receive the calculation expression from the frontend, evaluate it securely, and return the result.
- **Integration Points:** Receives RPC requests from the `CalculatorComponent`.
- **Dependencies:** Odoo HTTP routing system.
- **Technology Stack:** Python.

### Component Interaction Diagram
```mermaid
graph TD
    A[User] -- Clicks --> B(Menu Item: 'Calculator');
    B -- Triggers --> C(Client Action: 'ir.actions.client');
    C -- Mounts Component --> D(OWL Component: CalculatorComponent);
    D -- Renders --> E(Calculator UI: Display, Buttons);
    A -- Clicks Button --> D;
    D -- On '=' click, sends RPC --> F(Python Controller: CalculatorController);
    F -- Evaluates Expression --> F;
    F -- Returns Result --> D;
    D -- Updates State & UI --> E;
```

## 6. API Design and Integration
Not applicable. The module does not create or modify any public-facing REST or GraphQL APIs. All frontend-to-backend communication will be handled internally via Odoo's standard authenticated RPC mechanism.

## 7. Source Tree

The new `sample_odoo_calculator` module will be added to the existing `addons` directory. Its internal structure will follow Odoo conventions.

```plaintext
odoo_dev_project/
├── addons/
│   ├── sample_odoo_calculator/
│   │   ├── __init__.py
│   │   ├── __manifest__.py
│   │   ├── controllers/
│   │   │   ├── __init__.py
│   │   │   └── calculator_controller.py
│   │   ├── static/
│   │   │   └── src/
│   │   │       ├── components/
│   │   │       │   └── calculator/
│   │   │       │       ├── calculator.js
│   │   │       │       ├── calculator.scss
│   │   │       │       └── calculator.xml
│   │   │       └── legacy/
│   │   │           └── js/
│   │   │               └── calculator_action.js
│   │   ├── tests/
│   │   │   ├── __init__.py
│   │   │   └── test_calculation.py
│   │   └── views/
│   │       └── calculator_views.xml
│   └── ... (other addons)
├── ... (other project files)
```

## 8. Infrastructure and Deployment Integration
- **Existing Infrastructure:** The project uses Docker and Docker Compose to run the Odoo instance and its PostgreSQL database.
- **Enhancement Deployment Strategy:** The new module will be deployed by adding it to the `addons` directory. The Odoo instance will then need to be updated by either running an upgrade command or restarting the server and installing the module via the UI/CLI. The `docker-compose.yml` file's volumes must ensure the `sample_odoo_calculator` directory is accessible within the Odoo container.

## 9. Coding Standards
- **Python:** All Python code will adhere to PEP 8 standards. The `pylint-odoo` linter should be used to enforce Odoo-specific conventions.
- **JavaScript/OWL:** Code will follow standard Odoo frontend guidelines. Component files will be organized by feature, and class names will follow the `PascalCase` convention.
- **XML:** All XML files must be well-formed and follow Odoo's view definition structure.

## 10. Testing Strategy
- **Unit Tests:** The backend calculation logic in `calculator_controller.py` will be tested using Python's `unittest` library, integrated with Odoo's testing framework. Tests will be placed in the `tests/test_calculation.py` file and will cover all operations and edge cases (e.g., division by zero).
- **Integration/Frontend Tests:** The OWL component's behavior (state changes, event handling) can be tested using Odoo's JavaScript testing framework (QUnit). These tests would verify that button clicks update the display correctly and trigger RPC calls as expected.

## 11. Security Integration
- **Authentication:** The controller endpoint will be secured by Odoo's standard session-based authentication (`auth='user'`). Only logged-in users will be able to perform calculations.
- **Authorization:** The calculator's menu item will be linked to Odoo's group-based security model, allowing administrators to control which user roles can access the feature.
- **Input Sanitization:** The Python backend controller is critically responsible for safely evaluating the expression received from the frontend to prevent any form of injection or arbitrary code execution attack. An allowlist of characters (numbers, operators) or a safe evaluation method must be used.

## 12. Checklist Results Report
- **Overall Readiness:** **Ready for Development**. The architecture is straightforward, uses existing patterns, and has a low integration risk.
- **Critical Issues:** None. The primary open point regarding UI (floating vs. static widget) is a UX decision that does not block the initial implementation of the core components. The architecture can accommodate either choice.

## 13. Next Steps

### Developer Handoff
"This architecture document outlines the plan for the `sample_odoo_calculator` module. Begin with **Story 1.1** from the PRD to create the basic module structure inside the `addons` directory. Follow the component design and source tree structure defined in this document. Pay close attention to the security requirement for safe expression evaluation on the backend. The system is a standard Odoo 19 environment, so all development should follow established Odoo patterns."
