# Project Name: Odoo TikTok Shop Connector Product Requirements Document (PRD)

## 1. Goals and Background Context

### Goals

*   Automate the synchronization of inventory and sales orders between Odoo and TikTok Shop.
*   Significantly reduce manual data entry errors and operational overhead.
*   Decrease order processing time for TikTok sales.
*   Ensure 100% accurate financial tracking of TikTok platform fees.
*   Enable businesses to scale their operations across multiple TikTok Shop accounts.

### Background Context

Businesses using Odoo for back-end operations and TikTok Shop as a sales channel face a significant operational gap. They manually track inventory, leading to stock discrepancies, and re-enter sales orders from TikTok into Odoo, which is time-consuming and error-prone. Furthermore, accounting for TikTok's specific platform fees is complex and often inaccurate.

This project, the "Odoo TikTok Shop Connector," will establish a robust, bi-directional connection between an Odoo instance and multiple TikTok Shop seller accounts. Its core concept is the automated synchronization of inventory levels from Odoo to TikTok and sales orders from TikTok into Odoo, including the creation of vendor bills for platform fees to ensure accurate financial tracking.

### Change Log

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| | | | |

## 2. Requirements

### Functional

*   **FR1:** The system must allow an Odoo user to securely authenticate and connect one or more TikTok Shop seller accounts using OAuth 2.0.
*   **FR2:** The system must implement a robust and automated token refresh mechanism to maintain persistent API access for all connected shops.
*   **FR3:** The system must provide a mechanism for users to import foundational data from TikTok, including product categories, warehouses, and shipping methods, for initial mapping in Odoo.
*   **FR4:** The system must synchronize inventory levels for products and their variants from Odoo to TikTok Shop. Odoo shall be the single source of truth for stock quantities.
*   **FR5:** Inventory synchronization must be triggered both on a scheduled basis (polling) and in near real-time in response to stock movements in Odoo.
*   **FR6:** The system must automatically import new orders from TikTok Shop into Odoo as Sales Orders.
*   **FR7:** The order import process must be triggered by real-time webhooks, with a scheduled polling mechanism as a reliable fallback.
*   **FR8:** For each imported order, the system must automatically create a corresponding Vendor Bill in Odoo to accurately track and account for TikTok platform fees (e.g., commissions, service fees).
*   **FR9:** The system must update the order status on TikTok Shop (e.g., to "SHIPPED") when the corresponding delivery is validated in Odoo, including carrier and tracking information.

### Non-Functional

*   **NFR1:** All API credentials, access tokens, and other sensitive data must be securely stored.
*   **NFR2:** The connector must be developed as a new custom module named `tiktok_shop_connector` for Odoo Version 19.0.
*   **NFR3:** The system must maintain a detailed log of all synchronization activities, API calls, and errors within a dedicated Odoo model for auditing and debugging purposes.
*   **NFR4:** The connector's processes must not significantly degrade the overall performance of the Odoo instance. Webhook processing latency should be under 5 seconds.
*   **NFR5:** The inventory synchronization success rate must be greater than 99%.
*   **NFR6:** The order import success rate must be greater than 98%.

## 3. User Interface Design Goals

### Overall UX Vision

The UX vision is to provide a seamless and intuitive experience for Odoo users managing their TikTok Shop integrations. The connector should feel like a native part of Odoo, minimizing the learning curve and enabling efficient management of multiple TikTok Shop accounts, inventory synchronization, and order processing with minimal manual intervention.

### Key Interaction Paradigms

Interaction paradigms will adhere to standard Odoo UI/UX patterns, including:
*   Form views for configuration and detailed record viewing.
*   List views for managing multiple shop instances, logs, and imported data.
*   Action buttons for initiating manual synchronizations or data imports.
*   Wizards for guided setup processes (e.g., OAuth authentication).

### Core Screens and Views

From a product perspective, the most critical screens and views necessary to deliver the connector's value are:

*   **TikTok Shop Instance Configuration Screen:** A dedicated form view within Odoo for setting up and managing each connected TikTok Shop account, including OAuth authentication, token status, and general settings.
*   **Synchronization Log/Activity Dashboard:** A view to monitor the status and history of inventory synchronizations, order imports, and other API interactions, including error reporting.
*   **Foundational Data Mapping Views:** Screens or wizards to map TikTok categories, warehouses, and shipping methods to their Odoo equivalents.

### Accessibility: WCAG AA

Given that this is an Odoo module, we will aim for WCAG AA accessibility, leveraging Odoo's inherent accessibility features.

### Branding

The branding will adhere to Odoo's default styling and UI components. There are no custom branding elements specified or required for this module.

### Target Device and Platforms: Web Responsive

The primary target platform is Odoo's web interface, which is inherently web-responsive. This covers desktop and tablet usage within a web browser.

## 4. Technical Assumptions

### Repository Structure: Polyrepo

The connector will be developed as a single, self-contained Odoo custom module (`tiktok_shop_connector`) in its own repository. This aligns with standard Odoo development practices and allows for independent versioning and distribution.

### Service Architecture: Monolith

The connector will be architected as a monolithic Odoo module. It will interact directly with the TikTok Shop Open API and will not introduce external microservices. This approach leverages Odoo's built-in features for models, controllers, and business logic.

### Testing Requirements: Unit + Integration

The project requires both unit tests for individual components (e.g., helper functions, specific model methods) and integration tests that verify the end-to-end flows with a mocked TikTok Shop API. This ensures both component-level correctness and overall workflow reliability.

### Additional Technical Assumptions and Requests

*   **Primary Language/Framework:** Python, within the Odoo 19.0 framework.
*   **Database:** PostgreSQL, as managed by the Odoo instance.
*   **Hosting:** The solution must be compatible with Odoo.sh and standard on-premise Odoo deployment environments.
*   **API Dependency:** The solution's functionality is fundamentally dependent on the stability, availability, and documented features of the official TikTok Shop Open API.
*   **Odoo Version:** The target platform is strictly **Odoo Version 19.0**.
*   **Asynchronous Processing:** Asynchronous processing (e.g., using Odoo's message queue or `threaded` jobs) should be utilized for real-time inventory updates to avoid blocking UI operations.

## 5. Epic List

*   **Epic 1: Connector Foundation & Configuration**
    *   **Goal:** Establish the core Odoo module infrastructure, secure multi-shop authentication, and enable the import of foundational TikTok data for mapping. This epic ensures the connector can be set up and connected to TikTok Shop.
*   **Epic 2: Bi-Directional Core Data Synchronization**
    *   **Goal:** Implement the primary automated flows for one-way inventory synchronization from Odoo to TikTok and automated order import from TikTok into Odoo, including initial financial tracking for fees. This delivers the core problem-solving capabilities of the MVP.
*   **Epic 3: Real-time Order Updates & Operational Visibility**
    *   **Goal:** Ensure that Odoo can update order statuses on TikTok Shop, complete the order fulfillment workflow, and provide comprehensive logging for all connector activities for monitoring and debugging. This finalizes the MVP's core functionality and ensures operational health.

## 6. Epic 1: Connector Foundation & Configuration

**Expanded Goal:** This epic aims to establish the fundamental infrastructure for the Odoo TikTok Shop Connector. It encompasses setting up the core Odoo module, implementing secure OAuth 2.0 authentication for single and multiple TikTok Shop accounts, ensuring robust token refresh mechanisms, and providing the capability to import essential foundational data (categories, warehouses, shipping methods) from TikTok into Odoo for initial mapping and system readiness.

### Story 1.1: As an Odoo user, I want to securely connect a TikTok Shop account, so that I can authorize the connector to access my shop's data.

*   **Acceptance Criteria:**
    1.  The Odoo interface provides a clear method to initiate the TikTok Shop OAuth 2.0 authentication flow.
    2.  Upon successful authorization on TikTok's platform, the user is redirected back to Odoo.
    3.  Odoo securely stores the received access and refresh tokens for the connected TikTok Shop account.
    4.  The system displays a confirmation of successful connection within the Odoo UI.
    5.  The connection process handles potential errors during authorization gracefully and provides informative messages to the user.

### Story 1.2: As an Odoo user, I want the connector to automatically refresh TikTok API access tokens, so that the connection remains active without manual intervention.

*   **Acceptance Criteria:**
    1.  The system has a scheduled background job (cron job) that attempts to refresh access tokens for all connected TikTok Shop accounts before they expire.
    2.  Upon successful token refresh, the new access token is securely stored, replacing the old one.
    3.  The system logs all token refresh attempts and their outcomes (success/failure).
    4.  In case of refresh failure, the system logs a critical error and potentially notifies an administrator (as per NFR3).

### Story 1.3: As an Odoo user, I want to manage multiple TikTok Shop accounts within Odoo, so that I can centralize operations for all my shops.

*   **Acceptance Criteria:**
    1.  The Odoo module provides a dedicated model (`tiktok.shop.instance`) to store and manage configurations for each connected TikTok Shop.
    2.  The UI allows adding, editing, and deleting multiple TikTok Shop connections.
    3.  Each shop instance can be configured independently (e.g., linked to a specific Odoo company or warehouse if multi-company/warehouse is enabled).
    4.  The system correctly associates API calls and data synchronization with the respective TikTok Shop account.

### Story 1.4: As an Odoo user, I want to import TikTok Shop product categories, so that I can map them to Odoo product categories.

*   **Acceptance Criteria:**
    1.  The Odoo UI provides an action to trigger the import of product categories from a selected TikTok Shop instance.
    2.  The system successfully retrieves product categories via the TikTok Shop Open API.
    3.  Imported categories are stored in a dedicated Odoo model, capturing essential TikTok-specific details (e.g., TikTok category ID, name).
    4.  The user can view the imported TikTok categories within Odoo.
    5.  The system logs the success or failure of the category import process.

### Story 1.5: As an Odoo user, I want to import TikTok Shop warehouses, so that I can manage my stock locations.

*   **Acceptance Criteria:**
    1.  The Odoo UI provides an action to trigger the import of warehouses from a selected TikTok Shop instance.
    2.  The system successfully retrieves warehouse information via the TikTok Shop Open API.
    3.  Imported warehouses are stored in a dedicated Odoo model (or linked to existing `stock.warehouse` records if appropriate), capturing TikTok-specific details (e.g., TikTok warehouse ID, name).
    4.  The user can view the imported TikTok warehouses within Odoo.
    5.  The system logs the success or failure of the warehouse import process.

### Story 1.6: As an Odoo user, I want to import TikTok Shop shipping methods, so that I can map them to Odoo delivery methods.

*   **Acceptance Criteria:**
    1.  The Odoo UI provides an action to trigger the import of shipping methods from a selected TikTok Shop instance.
    2.  The system successfully retrieves shipping methods via the TikTok Shop Open API.
    3.  Imported shipping methods are stored in a dedicated Odoo model (or linked to `delivery.carrier` records), capturing TikTok-specific details (e.g., TikTok shipping method ID, name).
    4.  The user can view the imported TikTok shipping methods within Odoo.
    5.  The system logs the success or failure of the shipping method import process.

## 7. Epic 2: Bi-Directional Core Data Synchronization

**Expanded Goal:** This epic is designed to implement the critical, automated core data synchronization functionalities of the connector. It will ensure that Odoo remains the authoritative source for inventory levels, automatically pushing updates to TikTok Shop, and conversely, that all new sales orders from TikTok Shop are seamlessly imported into Odoo as Sales Orders. A key component is the accurate, automated creation of Vendor Bills for TikTok platform fees, ensuring complete financial transparency and reducing manual reconciliation efforts.

### Story 2.1: As an Odoo user, I want Odoo product variants' stock quantities to synchronize with TikTok Shop, so that my TikTok listings reflect accurate availability.

*   **Acceptance Criteria:**
    1.  The system correctly identifies Odoo product variants linked to TikTok Shop SKUs.
    2.  Stock quantity changes in Odoo for linked product variants are detected by the system.
    3.  The system sends the updated stock quantities to the corresponding TikTok Shop SKUs via the TikTok Shop Open API.
    4.  The synchronization process correctly handles product variants with multiple attributes.
    5.  The system logs the success or failure of each stock update for auditing (NFR3).

### Story 2.2: As an Odoo user, I want scheduled inventory synchronization, so that stock levels on TikTok Shop are regularly updated.

*   **Acceptance Criteria:**
    1.  A configurable Odoo cron job exists to trigger inventory synchronization at specified intervals (e.g., every 5 minutes).
    2.  The cron job iterates through all connected TikTok Shop instances and pushes stock updates for relevant products.
    3.  The system efficiently processes stock updates, handling potential API rate limits gracefully.
    4.  The system only sends updates for products whose stock has changed since the last sync, or as part of a full periodic refresh.

### Story 2.3: As an Odoo user, I want real-time inventory updates on TikTok Shop when stock changes in Odoo, so that overselling is prevented.

*   **Acceptance Criteria:**
    1.  Odoo inventory movements (e.g., sales order validation, inventory adjustments) trigger an immediate, asynchronous push of updated stock quantities to TikTok Shop for affected products.
    2.  The real-time updates leverage Odoo's asynchronous processing capabilities to avoid blocking user operations.
    3.  The system prioritizes real-time updates over scheduled updates for immediate stock changes.
    4.  The webhook processing latency for inventory changes is below 5 seconds (NFR4).

### Story 2.4: As an Odoo user, I want new TikTok Shop orders to automatically create Sales Orders in Odoo, so that I don't have to manually re-enter them.

*   **Acceptance Criteria:**
    1.  The system continuously monitors for new orders from connected TikTok Shop accounts.
    2.  Upon detection of a new order, the system creates a corresponding Sales Order in Odoo.
    3.  The Odoo Sales Order includes customer information, ordered products, quantities, and pricing as received from TikTok.
    4.  The system correctly maps TikTok products to existing Odoo products.
    5.  Orders are created with a configurable default sales workflow state in Odoo.

### Story 2.5: As an Odoo user, I want real-time order import via TikTok webhooks, so that order processing begins immediately.

*   **Acceptance Criteria:**
    1.  The Odoo module securely registers for relevant TikTok Shop order webhooks (e.g., new order, order status change).
    2.  Odoo includes an API endpoint capable of receiving and processing TikTok webhook notifications.
    3.  Upon receiving a new order webhook, the system initiates the order import process immediately.
    4.  The webhook processing latency for order imports is below 5 seconds (NFR4).

### Story 2.6: As an Odoo user, I want a fallback polling mechanism for order import, so that no orders are missed if webhooks fail.

*   **Acceptance Criteria:**
    1.  A configurable Odoo cron job exists to periodically poll the TikTok Shop Open API for new orders.
    2.  The polling mechanism retrieves orders that might have been missed by webhooks due to outages or misconfigurations.
    3.  The polling frequency is configurable to balance data freshness with API rate limits.
    4.  The system prevents duplicate import of orders already processed via webhooks.

### Story 2.7: As an Odoo user, I want vendor bills for TikTok platform fees created automatically with each order import, so that financial tracking is accurate.

*   **Acceptance Criteria:**
    1.  During the order import process (Stories 2.4/2.5/2.6), the system extracts all relevant platform fees (e.g., commission, service fees) from the TikTok order data.
    2.  The system automatically creates a Vendor Bill in Odoo for these fees, linked to the corresponding Sales Order.
    3.  The Vendor Bill accurately reflects the fee amounts and associates them with the correct TikTok "vendor" account.
    4.  The system uses configurable accounting rules to categorize the fees correctly in Odoo's chart of accounts.

## 8. Epic 3: Real-time Order Updates & Operational Visibility

**Expanded Goal:** This epic aims to finalize the MVP's core functionality by enabling Odoo to update the status of TikTok Shop orders (e.g., to "SHIPPED") upon delivery validation, thereby closing the fulfillment loop. Concurrently, it focuses on providing robust operational visibility by implementing detailed logging for all connector activities by implementing detailed logging for all connector activities. This ensures that users and administrators can monitor, debug, and audit every interaction between Odoo and TikTok Shop, fulfilling the critical requirement for transparency and system health.

### Story 3.1: As an Odoo user, I want TikTok Shop order status to update from Odoo upon delivery validation, so that customers are informed and tracking is consistent.

*   **Acceptance Criteria:**
    1.  When a Delivery Order in Odoo, linked to a TikTok Sales Order, is validated, the system detects this event.
    2.  The system then sends an update request to the TikTok Shop Open API to change the corresponding order's status (e.g., to "SHIPPED" or an equivalent status).
    3.  The update includes carrier information and the tracking number from the Odoo delivery.
    4.  The system handles potential errors from the TikTok API during the status update and logs them appropriately.
    5.  The system logs the success or failure of each order status update.

### Story 3.2: As an Odoo user/administrator, I want all synchronization activities and API interactions to be logged, so that I can monitor and debug the connector's operations.

*   **Acceptance Criteria:**
    1.  All significant events within the connector (e.g., token refresh, inventory sync, order import, status update) are recorded.
    2.  Logs include timestamps, operation type, affected TikTok Shop instance, and relevant data points (e.g., SKU, Order ID).
    3.  Error conditions are clearly distinguished and logged with sufficient detail for debugging.
    4.  Logs are stored in a dedicated, accessible Odoo model (`tiktok.connector.log` as per NFR3).
    5.  The logging mechanism adheres to Odoo's best practices for performance and log rotation.

## 9. Checklist Results Report

## 10. Next Steps

### UX Expert Prompt

### Architect Prompt
