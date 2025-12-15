# 2. High Level Architecture

## 2.1. Technical Summary

The architecture is a self-contained, monolithic Odoo 19 module named `tiktok_shop_connector`. The backend logic will be implemented in Python using the Odoo framework, while the frontend will utilize Odoo's standard XML views and JavaScript for any required client-side interactivity. The module will be deployed within a Docker-containerized environment, communicating with a PostgreSQL database. This approach directly supports the PRD's goals by creating a dedicated, installable application within Odoo to manage the bi-directional data synchronization with the external TikTok Shop API via REST calls and webhooks.

## 2.2. Platform and Infrastructure Choice

*   **Platform:** Odoo 19.0, containerized using Docker and Docker Compose.
*   **Key Services:** Odoo, PostgreSQL.
*   **Deployment Host and Regions:** The architecture is designed for portability. It is initially configured for local development but is compatible with standard on-premise Docker deployments and cloud platforms like Odoo.sh, as specified in the PRD.

## 2.3. Repository Structure

*   **Structure:** Polyrepo.
*   **Rationale:** The `tiktok_shop_connector` module will reside in its own dedicated repository. This aligns with the user's preference for project isolation (as seen with the `odoo_dev_project` example) and follows common Odoo development practices, allowing for independent versioning, testing, and distribution of the module.
*   **Monorepo Tool:** Not Applicable.
*   **Package Organization:** The repository will contain the Odoo module itself, along with a `docker-compose.yml` and configuration files to create a complete, self-contained development and testing environment.

## 2.4. High Level Architecture Diagram

```mermaid
graph TD
    subgraph "User's Browser"
        A[Odoo Web UI]
    end

    subgraph "Odoo 19 Instance (Docker Container)"
        A --> B{tiktok_shop_connector Module};
        B --> C[Odoo ORM/Business Logic];
        C --> D[(PostgreSQL Database)];
    end

    subgraph "External Services"
        E[TikTok Shop API]
    end

    B -- "REST API Calls (Products, Orders, etc.)" --> E;
    E -- "Webhooks (New Orders, etc.)" --> B;

```

## 2.5. Architectural Patterns

*   **Monolithic Module:** The entire functionality will be encapsulated within a single, installable Odoo module.
    *   *Rationale:* This is the standard and most effective way to extend Odoo. It leverages Odoo's built-in features for data, business logic, and UI, ensuring seamless integration.
*   **Odoo MVC Pattern:** We will use Odoo's Model-View-Controller pattern for structuring the application.
    *   *Rationale:* Adhering to the native framework pattern is essential for maintainability and leveraging Odoo's capabilities correctly. Models define the data structure, Views define the UI, and Controllers handle the business logic.
*   **Scheduled Actions & Cron Jobs:** Background tasks, such as polling for missed orders or refreshing API tokens, will be implemented using Odoo's built-in scheduler.
    *   *Rationale:* This provides a reliable, framework-native way to run periodic tasks without requiring external scheduling services.
*   **Webhook Handlers:** A dedicated controller endpoint will be created to receive and process real-time webhook events from the TikTok Shop API.
    *   *Rationale:* This enables the real-time order import functionality required by the PRD, providing immediate feedback loops.
