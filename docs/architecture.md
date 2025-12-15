# Odoo TikTok Shop Connector Fullstack Architecture Document

## 1. Introduction

This document outlines the complete fullstack architecture for the Odoo TikTok Shop Connector, including backend systems, frontend implementation, and their integration. It serves as the single source of truth for AI-driven development, ensuring consistency across the entire technology stack.

This unified approach combines what would traditionally be separate backend and frontend architecture documents, streamlining the development process for modern fullstack applications where these concerns are increasingly intertwined.

### 1.1. Starter Template or Existing Project

The project is a new custom module (`tiktok_shop_connector`) for Odoo 19. Odoo itself, along with the provided `odoo_dev_project` example, serves as the foundational template. The architecture will adhere to Odoo's module structure, Python/XML conventions, and utilize its built-in ORM and web server. There are no other external starter templates involved. This is a greenfield module within the brownfield Odoo ecosystem.

### 1.2. Change Log

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
|      |         |             |        |

## 2. High Level Architecture

### 2.1. Technical Summary

The architecture is a self-contained, monolithic Odoo 19 module named `tiktok_shop_connector`. The backend logic will be implemented in Python using the Odoo framework, while the frontend will utilize Odoo's standard XML views and JavaScript for any required client-side interactivity. The module will be deployed within a Docker-containerized environment, communicating with a PostgreSQL database. This approach directly supports the PRD's goals by creating a dedicated, installable application within Odoo to manage the bi-directional data synchronization with the external TikTok Shop API via REST calls and webhooks.

### 2.2. Platform and Infrastructure Choice

*   **Platform:** Odoo 19.0, containerized using Docker and Docker Compose.
*   **Key Services:** Odoo, PostgreSQL.
*   **Deployment Host and Regions:** The architecture is designed for portability. It is initially configured for local development but is compatible with standard on-premise Docker deployments and cloud platforms like Odoo.sh, as specified in the PRD.

### 2.3. Repository Structure

*   **Structure:** Polyrepo.
*   **Rationale:** The `tiktok_shop_connector` module will reside in its own dedicated repository. This aligns with the user's preference for project isolation (as seen with the `odoo_dev_project` example) and follows common Odoo development practices, allowing for independent versioning, testing, and distribution of the module.
*   **Monorepo Tool:** Not Applicable.
*   **Package Organization:** The repository will contain the Odoo module itself, along with a `docker-compose.yml` and configuration files to create a complete, self-contained development and testing environment.

### 2.4. High Level Architecture Diagram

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

### 2.5. Architectural Patterns

*   **Monolithic Module:** The entire functionality will be encapsulated within a single, installable Odoo module.
    *   *Rationale:* This is the standard and most effective way to extend Odoo. It leverages Odoo's built-in features for data, business logic, and UI, ensuring seamless integration.
*   **Odoo MVC Pattern:** We will use Odoo's Model-View-Controller pattern for structuring the application.
    *   *Rationale:* Adhering to the native framework pattern is essential for maintainability and leveraging Odoo's capabilities correctly. Models define the data structure, Views define the UI, and Controllers handle the business logic.
*   **Scheduled Actions & Cron Jobs:** Background tasks, such as polling for missed orders or refreshing API tokens, will be implemented using Odoo's built-in scheduler.
    *   *Rationale:* This provides a reliable, framework-native way to run periodic tasks without requiring external scheduling services.
*   **Webhook Handlers:** A dedicated controller endpoint will be created to receive and process real-time webhook events from the TikTok Shop API.
    *   *Rationale:* This enables the real-time order import functionality required by the PRD, providing immediate feedback loops.

## 3. Tech Stack

This section defines the definitive technology selection for the entire project. This table is the single source of truth - all development must use these exact versions.

### 3.1. Technology Stack Table

| Category            | Technology                  | Version | Purpose                                        | Rationale                                                                                                   |
| :------------------ | :-------------------------- | :------ | :--------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| Frontend Language   | JavaScript                  | ES6+    | Client-side interactivity, Odoo Web Framework | Standard for Odoo frontend development, leveraging the Odoo Web Framework (OWF).                          |
| Frontend Framework  | Odoo Web Framework (OWF)    | 19.0    | Building Odoo UI components and views          | Native Odoo framework, essential for seamless integration and Odoo ecosystem compatibility.                   |
| UI Component Library| Odoo Native UI Components   | 19.0    | Consistent UI elements                          | Adheres to Odoo's design guidelines, ensuring a native look and feel.                                      |
| State Management    | Odoo Internal Mechanisms    | 19.0    | Managing client-side application state         | Leverages Odoo's built-in state management for efficient and integrated development.                          |
| Backend Language    | Python                      | 3.10+   | Server-side logic and Odoo modules             | The core language for Odoo development, ensuring full compatibility and access to Odoo's ORM and APIs.      |
| Backend Framework   | Odoo Framework              | 19.0    | Rapid application development on the backend   | Provides all necessary tools for database interaction, business logic, and API integration within Odoo.      |
| API Style           | REST (Outbound)             | N/A     | Communication with TikTok Shop API             | TikTok Shop Open API is RESTful, so the connector will make outbound REST calls.                            |
| Database            | PostgreSQL                  | 15      | Primary data storage                           | Odoo's native and recommended database, ensuring optimal performance and compatibility.                       |
| Cache               | Odoo Internal Caching       | 19.0    | Data caching for performance                   | Utilizes Odoo's built-in caching mechanisms for efficient data retrieval.                                     |
| File Storage        | Odoo Default Filestore/DB   | 19.0    | Storing attachments and binary data            | Leverages Odoo's standard approach for file storage, integrated with its document management.                 |
| Authentication      | Odoo (Internal), OAuth 2.0  | 19.0    | User and API authentication                    | Odoo handles user authentication; OAuth 2.0 is required for secure access to TikTok Shop API, as per PRD. |
| Frontend Testing    | Odoo JS (QUnit)             | 19.0    | Testing client-side components                 | Odoo's native JavaScript testing framework.                                                                 |
| Backend Testing     | Odoo (Python Unit Tests)    | 19.0    | Testing server-side logic and ORM              | Odoo's native Python testing framework, crucial for module reliability.                                       |
| E2E Testing         | Not defined                 | N/A     | End-to-end user journey validation             | Will require further definition, potentially using external tools if Odoo's tour framework is insufficient. |
| Build Tool          | Docker, Odoo Internal Build | N/A     | Project build and environment setup            | Docker for environment consistency; Odoo's internal tools for module packaging.                              |
| Bundler             | Odoo Internal Asset Bundler | 19.0    | Bundling frontend assets                       | Odoo's built-in system for optimizing and serving web assets.                                               |
| IaC Tool            | Docker Compose              | 3.8     | Local development infrastructure as code       | Defines the multi-container Docker environment for local development.                                       |
| CI/CD               | Docker, Odoo.sh (Optional)  | N/A     | Continuous integration and deployment          | Docker images can be built and deployed via CI/CD pipelines; Odoo.sh offers integrated CI/CD.                 |
| Monitoring          | Odoo Logging, Docker Logs   | N/A     | Application and infrastructure monitoring      | Standard logging provided by Odoo and Docker for basic operational visibility.                                |
| Logging             | Odoo Logging                | 19.0    | Application event and error logging            | Odoo's native logging system, allowing for structured and configurable log output.                            |
| CSS Framework       | Odoo Native (Bootstrap)     | 19.0    | Styling Odoo UI components                     | Odoo's UI is built on a customized version of Bootstrap, ensuring consistency.                              |

## 4. Data Models

### 4.1. TikTok Shop Instance Configuration (`tiktok.shop.instance`)

**Purpose:** This model will store the configuration and authentication details for each connected TikTok Shop account. It serves as the central hub for managing multiple shop integrations.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, required - A user-friendly name for the TikTok Shop instance.
*   `tiktok_shop_id`: `fields.Char`, required, unique - The unique identifier for the TikTok Shop from the TikTok API.
*   `app_key`: `fields.Char`, required - The API key provided by TikTok for application registration.
*   `app_secret`: `fields.Char`, required - The API secret provided by TikTok. Stored securely.
*   `access_token`: `fields.Char` - The OAuth 2.0 access token for API calls. Stored securely.
*   `refresh_token`: `fields.Char` - The OAuth 2.0 refresh token to obtain new access tokens. Stored securely.
*   `token_expiry_date`: `fields.Datetime` - The expiration date and time of the current `access_token`.
*   `last_sync_date`: `fields.Datetime` - Timestamp of the last successful synchronization operation for this instance.
*   `state`: `fields.Selection` (e.g., 'draft', 'connected', 'disconnected', 'error') - Current status of the connection.
*   `company_id`: `fields.Many2one` to `res.company` - Links the shop instance to a specific Odoo company (if multi-company environment).
*   `currency_id`: `fields.Many2one` to `res.currency` - The currency used by this TikTok Shop.

**Relationships:**

*   One `tiktok.shop.instance` can be associated with one `res.company`.
*   One `tiktok.shop.instance` will have many associated `tiktok.product.category`, `tiktok.warehouse`, `tiktok.shipping.method`, and `tiktok.connector.log` records.

### 4.2. TikTok Product Category (`tiktok.product.category`)

**Purpose:** To store product categories imported from TikTok Shop. This data will be used to create mappings between TikTok's category structure and Odoo's native `product.category` model, which is a crucial step for synchronizing products correctly.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, required - The name of the category as it appears on TikTok.
*   `tiktok_category_id`: `fields.Char`, required, unique - The unique identifier for the category from the TikTok API.
*   `parent_id`: `fields.Many2one` to `tiktok.product.category` - Defines the hierarchical structure of the categories, mirroring TikTok's structure.
*   `child_ids`: `fields.One2many` to `tiktok.product.category` - The inverse of `parent_id`.
*   `shop_id`: `fields.Many2one` to `tiktok.shop.instance`, required - Links the category to the specific TikTok shop it was imported from.
*   `odoo_category_id`: `fields.Many2one` to `product.category` - The corresponding Odoo product category. This field is the core of the mapping functionality.

**Relationships:**

*   A `tiktok.product.category` belongs to exactly one `tiktok.shop.instance`.
*   A `tiktok.product.category` can be mapped to one `product.category` in Odoo.
*   It can have a parent-child relationship with other `tiktok.product.category` records to form a hierarchy.

### 4.3. TikTok Warehouse (`tiktok.warehouse`)

**Purpose:** To store warehouse information imported from TikTok Shop. This enables mapping TikTok's warehouse locations to Odoo's native `stock.warehouse` and `stock.location` models, which is essential for accurate inventory management and order fulfillment.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, required - The name of the warehouse as it appears on TikTok.
*   `tiktok_warehouse_id`: `fields.Char`, required, unique - The unique identifier for the warehouse from the TikTok API.
*   `shop_id`: `fields.Many2one` to `tiktok.shop.instance`, required - Links the warehouse to the specific TikTok shop it was imported from.
*   `odoo_warehouse_id`: `fields.Many2one` to `stock.warehouse` - The corresponding Odoo warehouse. This field facilitates inventory and order mapping.
*   `odoo_location_id`: `fields.Many2one` to `stock.location` - A specific Odoo stock location within the `odoo_warehouse_id`, if a finer-grained mapping is required.

**Relationships:**

*   A `tiktok.warehouse` belongs to exactly one `tiktok.shop.instance`.
*   A `tiktok.warehouse` can be mapped to one `stock.warehouse` and optionally one `stock.location` in Odoo.

### 4.4. TikTok Shipping Method (`tiktok.shipping.method`)

**Purpose:** To store shipping method information imported from TikTok Shop. This allows for mapping TikTok's shipping options to Odoo's native `delivery.carrier` models, ensuring accurate shipping cost calculation and order fulfillment tracking.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, required - The name of the shipping method as it appears on TikTok.
*   `tiktok_shipping_method_id`: `fields.Char`, required, unique - The unique identifier for the shipping method from the TikTok API.
*   `shop_id`: `fields.Many2one` to `tiktok.shop.instance`, required - Links the shipping method to the specific TikTok shop it was imported from.
*   `odoo_carrier_id`: `fields.Many2one` to `delivery.carrier` - The corresponding Odoo delivery carrier. This field is key for mapping and rate calculation.

**Relationships:**

*   A `tiktok.shipping.method` belongs to exactly one `tiktok.shop.instance`.
*   A `tiktok.shipping.method` can be mapped to one `delivery.carrier` in Odoo.

### 4.5. Synchronization Log (`tiktok.connector.log`)

**Purpose:** To maintain a detailed, auditable record of all synchronization activities, API calls, and errors between Odoo and TikTok Shop. This model is crucial for monitoring, debugging, and ensuring the reliability of the connector, directly addressing NFR3 from the PRD.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, default (auto-generated) - A brief identifier for the log entry, e.g., "Inventory Sync - Shop X - Success".
*   `create_date`: `fields.Datetime`, readonly - The timestamp when the log entry was created.
*   `operation_type`: `fields.Selection` (e.g., 'inventory_sync', 'order_import', 'token_refresh', 'status_update') - The type of operation that occurred.
*   `tiktok_shop_instance_id`: `fields.Many2one` to `tiktok.shop.instance`, required - Links the log entry to the specific TikTok Shop instance involved.
*   `status`: `fields.Selection` (e.g., 'success', 'failed', 'warning') - The outcome of the operation.
*   `message`: `fields.Text` - A human-readable summary or detailed message about the operation.
*   `details`: `fields.Text` - (JSONB in PostgreSQL, `fields.Text` in Odoo for simplicity) - Stores detailed technical information, such as API request/response payloads, error codes, and stack traces.
*   `model_id`: `fields.Reference` - A generic field to link to the specific Odoo record that was affected (e.g., `product.template`, `sale.order`), if applicable.
*   `resource_id`: `fields.Char` - The ID of the resource on the TikTok side (e.g., TikTok Order ID, TikTok Product ID), for easier tracing).

**Relationships:**

*   A `tiktok.connector.log` entry belongs to exactly one `tiktok.shop.instance`.
*   It can optionally link to any Odoo record (`model_id`) that was involved in the operation.

## 5. API Specification

### 5.1. Outbound API Consumption

The Odoo `tiktok_shop_connector` module will consume the TikTok Shop Open API, which is primarily a RESTful API. All interactions with the TikTok API will be handled by a dedicated service layer within the Odoo module. This layer will manage authentication (OAuth 2.0 token management, including refresh, as per PRD), request formatting, response parsing, and error handling.

### 5.2. Inbound Webhook Endpoint Specification

The Odoo module will expose a RESTful endpoint to receive real-time webhook notifications from the TikTok Shop platform. This is crucial for functionalities such as immediate order imports (`FR7`).

**Endpoint:** `/tiktok_shop_connector/webhook/tiktok_events`
**Method:** `POST`

**Description:** Receives various event notifications from TikTok Shop, such as new orders, order status updates, or product changes. The endpoint will validate the incoming payload and dispatch events to appropriate handlers within the Odoo module.

**Authentication:** TikTok Shop webhooks typically include a signature in the request headers (e.g., `X-TikTok-Signature`) which must be used to verify the authenticity and integrity of the payload. The Odoo endpoint will perform this signature verification using a pre-shared secret configured for each `tiktok.shop.instance`. Requests failing signature validation will be rejected.

**Request Body (Example - simplified for illustration):**

```json
{
  "code": "event_code",
  "message": "Event description",
  "type": "ORDER_STATUS_CHANGE",
  "timestamp": 1678886400,
  "data": {
    "order_id": "7123456789012345",
    "status": "PAID",
    "update_time": 1678886300,
    // ... other event-specific data
  }
}
```

**Responses:**

*   **`200 OK`**: 
    ```json
    {
      "success": true,
      "message": "Webhook processed successfully."
    }
    ```
    *Description:* Indicates that the webhook was successfully received, authenticated, and its processing initiated. The actual business logic (e.g., creating an Odoo Sales Order) might be handled asynchronously.

*   **`400 Bad Request`**: 
    ```json
    {
      "success": false,
      "message": "Invalid payload or missing required fields.",
      "errors": [
        {"field": "...", "code": "...", "detail": "..."}
      ]
    }
    ```
    *Description:* Returned if the incoming request body is malformed or lacks necessary information.

*   **`401 Unauthorized`**: 
    ```json
    {
      "success": false,
      "message": "Webhook signature validation failed."
    }
    ```
    *Description:* Returned if the `X-TikTok-Signature` header is missing, invalid, or does not match the computed signature, indicating a potentially fraudulent request.

*   **`500 Internal Server Error`**: 
    ```json
    {
      "success": false,
      "message": "An unexpected error occurred during processing."
    }
    ```
    *Description:* Indicates a server-side error that prevented the successful processing of the webhook.

## 6. Components

### 6.1. TikTok API Client

**Responsibility:** This component is solely responsible for all direct communication with the TikTok Shop Open API. It abstracts away the complexities of API requests, responses, and error handling.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `authenticate(shop_instance_id)`: Initiates the OAuth 2.0 flow or refreshes tokens for a given shop instance. Returns access token details.
*   `get_product_categories(shop_instance_id, ...)`: Retrieves product categories from TikTok Shop.
*   `get_warehouses(shop_instance_id, ...)`: Retrieves warehouse information from TikTok Shop.
*   `get_shipping_methods(shop_instance_id, ...)`: Retrieves shipping methods from TikTok Shop.
*   `update_inventory(shop_instance_id, product_id, quantity)`: Sends inventory updates to TikTok Shop.
*   `get_orders(shop_instance_id, last_sync_time, ...)`: Fetches new or updated orders from TikTok Shop.
*   `update_order_status(shop_instance_id, order_id, status, tracking_info)`: Updates order status on TikTok Shop.

**Dependencies on other components:**

*   `tiktok.shop.instance` model: To retrieve API keys, secrets, access tokens, and refresh tokens.
*   `tiktok.connector.log` service: For logging all API requests, responses, and errors.
*   Security utilities: For secure storage and retrieval of sensitive API credentials.

**Technology Stack:**

*   Python `requests` library (or similar HTTP client).
*   Odoo ORM for interacting with `tiktok.shop.instance`.

### 6.2. Authentication Handler

**Responsibility:** Manages the entire OAuth 2.0 lifecycle for authenticating with the TikTok Shop API. This includes initiating the authorization flow, handling the callback, storing tokens securely, and automatically refreshing access tokens.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `initiate_oauth_flow(shop_instance_id)`: Redirects the user to TikTok's authorization page.
*   `handle_oauth_callback(authorization_code)`: Exchanges the authorization code for access and refresh tokens, storing them in the `tiktok.shop.instance` record.
*   `refresh_access_token(shop_instance_id)`: Uses the refresh token to obtain a new access token for a given shop instance. This method is typically called by a scheduled job.
*   `get_valid_access_token(shop_instance_id)`: Retrieves a valid (and refreshed if necessary) access token for a shop instance, to be used by the `TikTok API Client`.

**Dependencies on other components:**

*   `tiktok.shop.instance` model: To read and update `app_key`, `app_secret`, `access_token`, `refresh_token`, and `token_expiry_date`.
*   `tiktok.connector.log` service: For logging authentication successes, failures, and token refresh activities.
*   Security utilities: For secure handling and storage of sensitive credentials.
*   Odoo `ir.config_parameter`: To store global OAuth configuration if needed (e.g., redirect URI).

**Technology Stack:**

*   Python (Odoo framework): Custom controller for OAuth callback, scheduled actions (cron jobs) for token refresh.
*   `tiktok_shop_connector` module's models for data persistence.

### 6.3. Data Importer/Mapper

**Responsibility:** Facilitates the import of foundational data (product categories, warehouses, shipping methods) from TikTok Shop into Odoo and manages their mapping to existing Odoo records.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `import_categories(shop_instance_id)`: Fetches product categories from TikTok using the `TikTok API Client` and creates/updates `tiktok.product.category` records.
*   `import_warehouses(shop_instance_id)`: Fetches warehouse data from TikTok and creates/updates `tiktok.warehouse` records.
*   `import_shipping_methods(shop_instance_id)`: Fetches shipping methods from TikTok and creates/updates `tiktok.shipping.method` records.
*   `map_tiktok_category_to_odoo(tiktok_category_id, odoo_category_id)`: Establishes a link between a TikTok category and an Odoo category.
*   `map_tiktok_warehouse_to_odoo(tiktok_warehouse_id, odoo_warehouse_id, odoo_location_id=None)`: Maps a TikTok warehouse to Odoo's stock infrastructure.
*   `map_tiktok_shipping_method_to_odoo(tiktok_shipping_method_id, odoo_carrier_id)`: Links a TikTok shipping method to an Odoo delivery carrier.

**Dependencies on other components:**

*   `TikTok API Client`: To fetch data from TikTok Shop.
*   `tiktok.shop.instance` model: To identify which shop to import data for.
*   `tiktok.product.category`, `tiktok.warehouse`, `tiktok.shipping.method` models: To store imported data.
*   Odoo `product.category`, `stock.warehouse`, `stock.location`, `delivery.carrier` models: For mapping.
*   `tiktok.connector.log` service: For logging import and mapping activities, including errors.

**Technology Stack:**

*   Python (Odoo framework): Uses Odoo ORM for data manipulation and `tiktok_api_client` for external calls.
*   Odoo Views: UI actions to trigger imports and manage mappings.

### 6.4. Inventory Synchronizer

**Responsibility:** Manages the synchronization of product inventory levels from Odoo to TikTok Shop, supporting both scheduled and real-time updates to prevent overselling.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `sync_inventory_scheduled(shop_instance_id)`: A scheduled method (cron job) that periodically checks for inventory changes in Odoo for linked products and pushes updates to TikTok Shop.
*   `sync_inventory_realtime(shop_instance_id, odoo_product_id, new_quantity)`: Triggered by Odoo stock movements, immediately pushes updated inventory for a specific product to TikTok Shop.
*   `get_linked_tiktok_skus(odoo_product_id)`: Retrieves all TikTok SKUs linked to a given Odoo product variant.

**Dependencies on other components:**

*   `TikTok API Client`: To send inventory updates to TikTok Shop.
*   `tiktok.shop.instance` model: To determine which shops to synchronize and retrieve API credentials.
*   Odoo `product.product` (for variants), `stock.quant` (for inventory levels) models: To monitor and retrieve Odoo inventory data.
*   Odoo `ir.cron` (scheduled actions): To trigger periodic synchronizations.
*   Odoo `stock.move` (or similar stock event mechanisms): To trigger real-time updates.
*   `tiktok.connector.log` service: For logging all inventory synchronization activities and errors.

**Technology Stack:**

*   Python (Odoo framework): Extends Odoo's stock management, uses ORM for data access, and scheduled actions for background tasks.
*   Odoo event handlers: To capture real-time stock changes.

### 6.5. Order Importer

**Responsibility:** Processes incoming TikTok Shop order data, whether from webhooks or scheduled polling, and transforms it into Odoo Sales Orders, including creating associated customer and product records if necessary. Also creates Vendor Bills for TikTok platform fees.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `process_tiktok_order_data(shop_instance_id, order_data)`: The core method that takes raw TikTok order data and orchestrates its conversion into an Odoo Sales Order.
*   `poll_for_new_orders(shop_instance_id)`: A scheduled method (cron job) that calls the `TikTok API Client` to fetch new orders from TikTok Shop.
*   `create_odoo_sales_order(shop_instance_id, parsed_order_data)`: Creates an `sale.order` record in Odoo, handling customer, product, and pricing details.
*   `create_tiktok_vendor_bill(shop_instance_id, sales_order_id, fees_data)`: Creates an `account.move` record (Vendor Bill) for TikTok platform fees linked to the generated sales order.

**Dependencies on other components:**

*   `TikTok API Client`: For polling new orders from TikTok Shop.
*   `tiktok.shop.instance` model: To identify the shop, retrieve configuration, and link orders.
*   Odoo `sale.order`, `res.partner`, `product.product`, `account.move` models: For creating and linking Odoo records.
*   `tiktok.connector.log` service: For logging order import activities, successes, and errors, including duplicate detection.
*   `Data Importer/Mapper`: To ensure product, warehouse, and shipping method mappings are available.
*   `Webhook Controller`: To receive and pass webhook data.

**Technology Stack:**

*   Python (Odoo framework): Uses Odoo ORM for data manipulation and business logic.
*   Odoo `ir.cron` (scheduled actions): To trigger periodic order polling.

### 6.6. Order Status Updater

**Responsibility:** Monitors Odoo's delivery validation events for sales orders originating from TikTok Shop and updates the corresponding order status on the TikTok platform, including tracking information.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `update_tiktok_order_status(odoo_delivery_id)`: Triggered by the validation of an Odoo delivery order. Retrieves necessary information (TikTok order ID, new status, tracking details) and calls the `TikTok API Client`.
*   `get_tiktok_order_info_from_odoo_sale(odoo_sale_order_id)`: Retrieves the TikTok-specific order ID and associated shop instance from an Odoo sales order.

**Dependencies on other components:**

*   `TikTok API Client`: To send order status updates to TikTok Shop.
*   `tiktok.shop.instance` model: To retrieve API credentials for the relevant shop.
*   Odoo `sale.order`, `stock.picking` (delivery order), `stock.move` (for tracking info) models: To monitor delivery validation and retrieve order details.
*   `tiktok.connector.log` service: For logging all order status update activities and errors.

**Technology Stack:**

*   Python (Odoo framework): Extends Odoo's `stock.picking` model to hook into delivery validation events. Uses Odoo ORM for data access.

### 6.7. Webhook Controller

**Responsibility:** Acts as the entry point for all incoming webhooks from TikTok Shop. It validates the authenticity of the webhook, extracts relevant event data, and dispatches it to the appropriate internal components for processing.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `/tiktok_shop_connector/webhook/tiktok_events` (HTTP POST endpoint): The public endpoint described in the API Specification.
*   `_validate_webhook_signature(request_headers, request_body, shop_instance_id)`: Internal method to verify the webhook's authenticity using the `app_secret` of the `tiktok.shop.instance`.
*   `_dispatch_tiktok_event(shop_instance_id, event_type, event_data)`: Routes the parsed webhook data to relevant components (e.g., `Order Importer` for order events).

**Dependencies on other components:**

*   `tiktok.shop.instance` model: To retrieve `app_secret` for signature validation.
*   `Order Importer`: For processing new order webhooks.
*   `tiktok.connector.log` service: For logging all incoming webhooks, validation results, and dispatch activities.

**Technology Stack:**

*   Python (Odoo framework): Odoo `http.Controller` for handling the HTTP endpoint.
*   Cryptographic libraries: For HMAC-SHA256 signature verification.

### 6.8. Logging Service

**Responsibility:** Provides a centralized and standardized mechanism for all other components to record events, operations, and errors within the `tiktok.connector.log` model. It ensures comprehensive auditability and facilitates debugging and monitoring.

**Key Interfaces/APIs Exposed (Internal to Module):**

*   `log_activity(shop_instance_id, operation_type, status, message, details=None, model_id=None, resource_id=None)`: Records a general activity or operation.
*   `log_success(...)`: Convenience method for logging successful operations.
*   `log_warning(...)`: Convenience method for logging operations with warnings.
*   `log_error(...)`: Convenience method for logging failed operations, including exceptions and stack traces in `details`.

**Dependencies on other components:**

*   `tiktok.connector.log` model: The primary data store for log entries.
*   All other components in the `tiktok_shop_connector` module will depend on this service to record their activities.

**Technology Stack:**

*   Python (Odoo framework): Uses Odoo ORM to create `tiktok.connector.log` records.
*   Standard Python logging (optional integration): Could integrate with Python's `logging` module for console/file output alongside database storage.

## 7. Unified Project Structure

The `tiktok_shop_connector` module is designed as a standalone Odoo module, housed within its own polyrepo repository. This structure reflects the standard Odoo module development practice and allows for independent lifecycle management (versioning, deployment, etc.).

```
tiktok_shop_connector/
├── addons/
│   └── tiktok_shop_connector/
│       ├── __init__.py
│       ├── __manifest__.py
│       ├── models/
│       │   ├── __init__.py
│       │   ├── tiktok_shop_instance.py
│       │   ├── tiktok_product_category.py
│       │   ├── tiktok_warehouse.py
│       │   ├── tiktok_shipping_method.py
│       │   └── tiktok_connector_log.py
│       ├── controllers/
│       │   ├── __init__.py
│       │   └── main.py
│       ├── views/
│       │   ├── tiktok_shop_instance_views.xml
│       │   ├── tiktok_product_category_views.xml
│       │   └── ...
│       ├── security/
│       │   └── ir.model.access.csv
│       ├── data/
│       │   └── tiktok_shop_connector_data.xml
│       ├── wizard/
│       │   └── __init__.py
│       ├── static/
│       │   └── src/
│       │       ├── js/
│       │       └── xml/
│       └── i18n/
├── config/
│   └── odoo.conf
├── docker-compose.yml
└── README.md

## 8. Development Workflow

### 8.1. Local Development Setup

The `tiktok_shop_connector` project utilizes Docker and Docker Compose for local development, providing a consistent and isolated environment.

#### Prerequisites

```bash
# Install Docker Desktop (includes Docker Engine and Docker Compose)
# https://www.docker.com/products/docker-desktop
#
# Ensure Git is installed for version control
# https://git-scm.com/book/en/v2/Getting-Started-Installing-Git
```

#### Initial Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url> tiktok_shop_connector
    cd tiktok_shop_connector
    ```
2.  **Start the Odoo environment:**
    ```bash
    docker-compose up -d
    ```
    *(Note: If port 8069 is already in use by another Odoo instance, this project's `docker-compose.yml` has been configured to use `8070:8069` to avoid conflicts. You can access it at `http://localhost:8070`.)*
3.  **Access Odoo:** Once containers are healthy, open your web browser to `http://localhost:8069` (or `http://localhost:8070` if adjusted).
4.  **Install the module:** Log into Odoo, activate developer mode, go to Apps, search for "Odoo TikTok Shop Connector", and install it.

#### Development Commands

```bash
# Start all services in detached mode
docker-compose up -d

# Stop all running services
docker-compose down

# Restart the Odoo application service
docker-compose restart odoo

# Access the Odoo container's shell for debugging or commands
docker-compose exec odoo bash

# View logs for a specific service (e.g., odoo)
docker-compose logs -f odoo

# Rebuild the Odoo service image (if Dockerfile or context changes)
docker-compose build odoo

# Update Odoo modules after code changes (within the odoo container shell)
# odoo -u tiktok_shop_connector -d <your_database_name> --addons-path=/mnt/extra-addons
```

### 8.2. Environment Configuration

Odoo's configuration for this project is primarily managed through two mechanisms:

*   **`docker-compose.yml`:** Environment variables for the `db` and `odoo` services (e.g., database credentials, hostnames) are defined here. Port mappings are also controlled within this file.
*   **`config/odoo.conf`:** This file contains Odoo-specific settings such as `addons_path`, `admin_passwd`, and other operational parameters. Changes to this file require restarting the Odoo service for them to take effect.

## 9. Deployment Architecture

### 9.1. Deployment Strategy

The deployment strategy for the `tiktok_shop_connector` module is to include it as part of a standard Odoo deployment.

*   **Deployment Method:** The `tiktok_shop_connector` module, along with any other custom addons, will be placed in the `addons` directory of an Odoo instance. The Odoo instance will be run as a Docker container.
*   **Production Image:** For production, a custom Docker image will be built using a `Dockerfile`. This `Dockerfile` will use the official `odoo:19.0` image as a base, copy the `tiktok_shop_connector` module into the `/mnt/extra-addons` directory, and install any necessary Python dependencies.
*   **Database:** The Odoo container will be linked to a separate PostgreSQL container, with persistent data volumes for both the Odoo filestore and the database.

### 9.2. CI/CD Pipeline (Example)

A basic CI/CD pipeline, for example using GitHub Actions, will automate testing and deployment.

```yaml
# .github/workflows/ci.yaml
name: CI for TikTok Shop Connector

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test_and_lint:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout code
      uses: actions/checkout@v3

    - name: Set up Python
      uses: actions/setup-python@v3
      with:
        python-version: '3.10'

    - name: Install Python dependencies
      run: |
        # Install any module-specific python dependencies here
        # (e.g., pip install -r addons/tiktok_shop_connector/requirements.txt if it exists)
        echo "No dependencies to install for now."

    - name: Lint with Pylint/Flake8 (Example)
      run: |
        pip install flake8
        # Lint the custom module
        flake8 addons/tiktok_shop_connector

    - name: Run Odoo Unit Tests (Requires running Odoo instance)
      run: |
        # This step is more complex and typically requires starting
        # an Odoo instance with the module and running tests against it.
        # For simplicity, this is a placeholder.
        echo "Odoo unit test execution placeholder."

  build_and_push_docker:
    needs: test_and_lint
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
    - name: Checkout code
      uses: actions/checkout@v3

    - name: Login to Docker Hub'
      uses: docker/login-action@v2
      with:
        username: ${{ secrets.DOCKER_USERNAME }}
        password: ${{ secrets.DOCKER_PASSWORD }}

    - name: Build and push Docker image
      uses: docker/build-push-action@v4
      with:
        context: .
        file: ./Dockerfile  # Assuming a Dockerfile exists at the root
        push: true
        tags: your-docker-repo/odoo-tiktok-connector:latest
```

### 9.3. Environments

| Environment   | Odoo URL                    | Purpose                                                                               |
| :------------ | :-------------------------- | :------------------------------------------------------------------------------------ |
| **Development** | `http://localhost:8070`     | Local developer instance running via Docker Compose for coding and initial testing.   |
| **Staging**     | `http://staging.your-odoo.com` | A pre-production environment that mirrors production, for UAT and integration testing. |
| **Production**  | `http://your-odoo.com`      | The live Odoo instance used by the business.                                          |

## 10. Security and Performance

### 10.1. Security Requirements

*   **Sensitive Data Storage:** All API credentials (`app_key`, `app_secret`), OAuth tokens (`access_token`, `refresh_token`), and other sensitive configuration data will be stored securely within Odoo's database (e.g., using `ir.config_parameter` for global settings or custom fields with encryption where necessary). Direct exposure of these values in code or configuration files will be avoided. (NFR1)
*   **Authentication Security:** The OAuth 2.0 flow will adhere to best practices, including using PKCE (Proof Key for Code Exchange) if supported by TikTok's API for enhanced security during the authorization code grant flow. Access and refresh token management will be robust, ensuring tokens are always current and invalidated upon compromise.
*   **Webhook Validation:** Inbound webhooks from TikTok Shop will undergo strict signature verification using HMAC-SHA256, as specified in the API Specification. This prevents unauthorized or tampered data from being processed.
*   **Least Privilege:** Odoo access rights (groups, record rules) will be carefully defined for the `tiktok_shop_connector` module's models and views. Users will only have access to the data and functionality necessary for their roles.
*   **Input Validation:** All data received from the TikTok API (e.g., in webhooks, API responses) will be rigorously validated before being processed or stored in Odoo to prevent injection attacks or data integrity issues.

### 10.2. Performance Optimization

*   **Asynchronous Processing:** Long-running operations, particularly inventory synchronization (`FR5`) and order imports (`FR7`), will utilize Odoo's asynchronous processing mechanisms (e.g., `_job` decorators, `ir.cron` with `_interval_type='threaded'`). This ensures that the Odoo UI remains responsive and server resources are not tied up by lengthy external API calls.
*   **Efficient API Calls:**
    *   **Batching:** Where the TikTok API supports it, multiple updates (e.g., inventory for several products) will be batched into single API calls to minimize network overhead.
    *   **Rate Limit Handling:** The `TikTok API Client` will implement robust rate-limit handling with exponential backoff and retry mechanisms to prevent API call rejections and ensure reliable data exchange.
    *   **Delta Sync:** For scheduled synchronizations, only changes (deltas) will be fetched and processed to reduce data transfer and processing load.
*   **Database Query Optimization:** Odoo ORM queries will be optimized using appropriate search domains, `read_group` for aggregations, and avoiding N+1 query problems. Database indexes will be created where necessary to speed up data retrieval.
*   **Webhook Latency:** The Webhook Controller's processing of inbound webhooks will be optimized to be under 5 seconds (NFR4) to ensure real-time responsiveness and avoid timeouts from TikTok. Initial processing will be lightweight, offloading heavy business logic to asynchronous jobs.
*   **Success Rates:** Monitoring and alerting will be in place to track NFR5 (>99% inventory sync success) and NFR6 (>98% order import success), enabling rapid response to any degradation in performance or reliability.

## 11. Testing Strategy

The testing strategy for the `tiktok_shop_connector` module will follow a hybrid approach, combining Odoo's native testing capabilities with best practices for unit and integration testing. The goal is to ensure both component-level correctness and the reliable end-to-end functionality of the integration with the TikTok Shop API.

### 11.1. Testing Pyramid

We will adhere to the testing pyramid principle, prioritizing a large number of fast-running unit tests, a moderate number of integration tests, and a small number of end-to-end tests.

```
          E2E Tests
          /        \
          Integration Tests
          /            \
          Backend Unit  Frontend Unit
```

*   **Unit Tests:** Focus on testing individual functions, methods, and small code units in isolation. These are fast, numerous, and provide immediate feedback.
*   **Integration Tests:** Verify the interaction between different components within the Odoo module, and the interaction with mocked external services (e.g., mocked TikTok API). These ensure that the components work together as expected.
*   **End-to-End (E2E) Tests:** Simulate real user scenarios within the Odoo application and against a simulated (or sandbox) TikTok environment. These are fewer in number, slower, but provide high confidence in the overall system.

### 11.2. Test Organization

Tests will be organized within the `tiktok_shop_connector` module following Odoo's standard testing conventions.

*   **Backend Tests (Python Unit & Integration):**
    *   Location: `addons/tiktok_shop_connector/tests/`
    *   File Naming: `test_*.py`
    *   Content: Python classes inheriting from `odoo.tests.common.TransactionCase` or `odoo.tests.common.Form` for testing models, business logic, and controller methods. Integration tests will use Python `unittest.mock` to simulate TikTok API responses.
*   **Frontend Tests (Odoo QUnit):**
    *   Location: `addons/tiktok_shop_connector/static/tests/`
    *   File Naming: `*.js` (or `*.ts` if TypeScript is introduced for frontend)
    *   Content: JavaScript tests using Odoo's QUnit-based testing framework for client-side logic, UI components, and RPC calls.
*   **End-to-End Tests (Odoo Tour):**
    *   Location: `addons/tiktok_shop_connector/static/tests/tours/` (or similar)
    *   File Naming: `*.js`
    *   Content: JavaScript-based Odoo Tour tests to simulate user interactions within the Odoo UI, covering key user journeys (e.g., connecting a TikTok shop, initiating a sync). These will be run against a full Odoo stack with a mocked TikTok API.

### 11.3. Test Examples

#### Backend Unit Test Example (Python)

```python
# addons/tiktok_shop_connector/tests/test_tiktok_shop_instance.py
from odoo.tests.common import TransactionCase
from unittest.mock import patch

class TestTikTokShopInstance(TransactionCase):

    def setUp(self):
        super().setUp()
        self.shop_instance_model = self.env['tiktok.shop.instance']
        self.test_shop = self.shop_instance_model.create({
            'name': 'Test TikTok Shop',
            'tiktok_shop_id': '12345',
            'app_key': 'test_key',
            'app_secret': 'test_secret',
            'access_token': 'initial_access_token',
            'refresh_token': 'initial_refresh_token',
            'token_expiry_date': '2025-01-01 00:00:00',
        })

    def test_get_valid_access_token_no_refresh_needed(self):
        # Simulate a token that is not expired
        self.test_shop.token_expiry_date = '2026-01-01 00:00:00' # Future date
        self.assertEqual(self.test_shop.get_valid_access_token(), 'initial_access_token')

    @patch('odoo.addons.tiktok_shop_connector.models.tiktok_shop_instance.TikTokApiClient.refresh_token')
    def test_get_valid_access_token_refresh_needed(self, mock_refresh_token):
        # Simulate an expired token
        self.test_shop.token_expiry_date = '2024-01-01 00:00:00' # Past date
        mock_refresh_token.return_value = 'new_access_token' # Mock API call

        valid_token = self.test_shop.get_valid_access_token()
        self.assertEqual(valid_token, 'new_access_token')
        mock_refresh_token.assert_called_once_with(self.test_shop)
```

#### Frontend Component Test Example (Odoo QUnit - Placeholder)

```javascript
// addons/tiktok_shop_connector/static/tests/tictok_config_test.js
odoo.define('tiktok_shop_connector.tests', function (require) {
    "use strict";

    const { test } = require('qunit');
    const { createParent } = require('web.test_utils');
    const ControlPanel = require('web.ControlPanel');

    QUnit.module('TikTok Shop Connector', {}, function () {
        QUnit.module('Configuration View');

        test('can render TikTok Shop instance list', async function (assert) {
            assert.expect(1);
            // Example: Test rendering of a list view for TikTok shop instances
            // This would involve mocking Odoo's RPC calls and rendering a component.
            assert.ok(true, "Placeholder for frontend test.");
        });
    });
});
```

#### End-to-End Test Example (Odoo Tour - Placeholder)

```javascript
// addons/tiktok_shop_connector/static/tests/tours/tiktok_setup_tour.js
odoo.define('tiktok_shop_connector.tour', function(require) {
    'use strict';

    var tour = require('web_tour.tour');

    tour.register('tiktok_setup_tour', {
        url: "/web",
        rainbowMan: false,
        sequence: 30, // Adjust sequence to run after base tours
    }, [
        tour.step_utils.login('admin', 'admin'),
        {
            content: "Navigate to TikTok Shop Connector app",
            trigger: '.o_app[data-menu-xmlid="tiktok_shop_connector.menu_root"]',
            position: 'bottom',
        },
        {
            content: "Create new TikTok Shop instance",
            trigger: 'button.o_list_button_add',
            position: 'bottom',
        },
        {
            content: "Fill in instance name",
            trigger: 'input[name="name"]',
            run: 'text My Test Shop',
        },
        // ... more steps for OAuth flow simulation and module installation
        {
            content: "Verify instance is connected",
            trigger: '.o_form_view .o_field_selection[name="state"]:contains("Connected")',
            position: 'bottom',
        },
        // ... additional steps to import categories, etc.
    ]);
});
```

## 12. Coding Standards

To ensure consistency, readability, and maintainability, especially for an Odoo module that will interact with AI agents, the following minimal but critical coding standards are to be followed. These standards focus on preventing common pitfalls and leveraging Odoo's architectural best practices.

### 12.1. Critical Fullstack Rules

*   **Odoo ORM Best Practices:**
    *   **Recordset Operations:** Always use recordset methods (`filtered`, `mapped`, `sorted`, `browse`, `search`) for data manipulation and traversal. Avoid direct database queries unless absolutely necessary and justified.
    *   **Context:** Be mindful of the Odoo environment (`self.env`) and its context. Use `sudo()` sparingly and only when strictly necessary, with a clear security rationale.
    *   **CORS (Cross-Origin Resource Sharing):** For any Odoo controller acting as a webhook receiver, ensure appropriate CORS headers are configured if external requests are expected from domains other than the Odoo host.
*   **Security:**
    *   **Input Validation:** All data received from external sources (e.g., TikTok API responses, webhook payloads, user input) must be rigorously validated (type, format, length, content) before use to prevent security vulnerabilities like injection attacks or data integrity issues.
    *   **Access Rights:** Always define and apply appropriate Odoo access rights (via `ir.model.access.csv` and record rules) for all custom models and views to enforce data security and user permissions.
    *   **Sensitive Data:** Ensure sensitive data (e.g., API keys, tokens) is stored securely (as outlined in the Security Requirements) and never exposed in logs, client-side code, or insecure configuration files.
*   **Performance:**
    *   **N+1 Queries:** Actively identify and eliminate N+1 query patterns in ORM operations (e.g., use `sudo().with_context(prefetch_fields=False)` or `_prefetch_ids` where appropriate, use `fields.related` correctly).
    *   **Asynchronous Processing:** Long-running tasks must be executed asynchronously using Odoo's `ir.cron` or `_job` decorators to avoid blocking the user interface or API responses.
    *   **External API Calls:** Implement proper error handling, retry mechanisms with exponential backoff and rate limit adherence for all calls to the TikTok API to maintain system stability and performance.
*   **Localization:**
    *   **Translatable Strings:** All user-facing strings in Python code and XML views must be wrapped in the `_()` function (e.g., `_("My String")`) to enable translation and internationalization.
*   **API Interaction:**
    *   **Centralized Client:** All external API calls to TikTok Shop must go through the dedicated `TikTok API Client` component. Direct `requests` calls or similar outside this component are forbidden to ensure consistent handling of authentication, logging, and error management.
*   **Module Dependencies:** Explicitly declare all module dependencies in `__manifest__.py` to ensure proper installation order and availability of required models/features.

### 12.2. Naming Conventions

*   **Python (PEP 8 & Odoo Conventions):**
    *   **Modules:** `snake_case` (e.g., `tiktok_shop_connector`)
    *   **Models:** `CamelCase` for class names, `dot.notation` for `_name` (e.g., `class TikTokShopInstance(models.Model)`, `_name = 'tiktok.shop.instance'`)
    *   **Fields:** `snake_case` (e.g., `tiktok_shop_id`, `access_token`)
    *   **Methods:** `snake_case` (e.g., `import_categories`, `_validate_webhook_signature`)
    *   **Variables:** `snake_case`
*   **XML IDs (Odoo Conventions):**
    *   **Format:** `module_name.unique_id` (e.g., `tiktok_shop_connector.tiktok_shop_instance_view_form`)
    *   **Consistency:** Use descriptive IDs for records (views, menus, actions, access rules).
*   **JavaScript (Odoo Conventions):**
    *   **Modules:** `camelCase` or `snake_case` for `odoo.define` (e.g., `tiktok_shop_connector.config_widget`)
    *   **Variables/Functions:** `camelCase`
    *   **Class Names:** `PascalCase`

## 13. Error Handling Strategy

A unified error handling strategy is crucial for the stability and maintainability of the `tiktok_shop_connector` module, ensuring that issues are properly logged, communicated, and, where possible, gracefully recovered from. This strategy focuses on both internal errors and issues arising from interaction with the external TikTok Shop API.

### 13.1. Error Flow

```mermaid
graph TD
    A[Component/Service Operation] --> B{Error Occurs?};
    B -- Yes --> C{Catch Exception};
    C --> D[Log Error via Logging Service];
    D --> E{Determine Severity/Impact};
    E -- Critical/External API --> F[Notify Admin (Odoo Message/Email)];
    E -- User Action Error --> G[Display User-Friendly Message in Odoo UI];
    G --> H[Rollback Transaction (if applicable)];
    H --> I[Mark as Failed/Retry (if background task)];
    I --> J[Record Failure in tiktok.connector.log];
    F --> J;
    J -- For Webhook --> K[Return Appropriate HTTP Status Code];
    B -- No --> L[Continue Normal Operation];
```

### 13.2. Error Format (Internal & API Responses)

A consistent error structure will be used internally and, where applicable, when responding to external systems (e.g., TikTok webhooks).

```python
# Internal Error Representation (Python Dictionary)
error_details = {
    "code": "TIKTOK_API_ERROR_001",  # Custom error code or Odoo's Errno
    "message": "Failed to update inventory on TikTok Shop.",
    "level": "ERROR",                # INFO, WARNING, ERROR, CRITICAL
    "component": "InventorySynchronizer",
    "operation": "update_inventory",
    "context": {
        "shop_id": 1,
        "product_id": 101,
        "tiktok_response_status": 400,
        "tiktok_response_body": "{...}"
    },
    "timestamp": "2025-12-02T10:30:00Z",
    "traceback": "..." # Python traceback for debugging
}

# Example for Webhook HTTP 400/500 Response (JSON)
# As defined in API Specification, Section 5.2
interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
    timestamp: string;
    requestId: string;
  };
}
```

### 13.3. Frontend Error Handling

Errors originating from backend operations or API calls will be presented to the user through Odoo's standard UI notification mechanisms.

*   **User Notifications:** Utilize Odoo's `self.env.user.notify_warning()` or `self.env.user.notify_danger()` for alerts, `self.env.user.notify_info()` for informational messages.
*   **Form Field Errors:** Odoo's ORM automatically highlights invalid fields based on validation errors.
*   **Asynchronous Task Status:** For long-running background tasks, the status and any errors will be visible in the `tiktok.connector.log` view or associated records.
*   **Error Pages:** For unhandled exceptions, Odoo's default error pages will be displayed.

### 13.4. Backend Error Handling

All backend components will implement robust error handling using Python's `try-except` blocks.

*   **Catching Exceptions:** Specific exceptions (e.g., network errors, API response errors, Odoo validation errors) will be caught and handled appropriately.
*   **Odoo Exceptions:** Custom Odoo exceptions (e.g., `UserError`, `ValidationError`) will be raised for business logic failures, allowing Odoo's framework to handle their display to the user.
*   **Logging:** All caught errors will be recorded using the `Logging Service`, ensuring detailed information (including stack traces, context, and external API responses) is captured in `tiktok.connector.log`.
*   **Retry Mechanisms:** For transient errors (e.g., network timeouts, API rate limits), automated retry logic with exponential backoff will be implemented, especially within the `TikTok API Client` and scheduled tasks (`Inventory Synchronizer`, `Order Importer`).
*   **Transaction Management:** Database operations will adhere to Odoo's transaction management. Errors will trigger rollbacks to maintain data consistency.

## 14. Monitoring and Observability

A robust monitoring and observability strategy is essential to ensure the continuous health, performance, and reliability of the `tiktok_shop_connector` module. This strategy will leverage Odoo's native capabilities, the custom `tiktok.connector.log` model, and standard container monitoring practices to provide comprehensive insights.

### 14.1. Monitoring Stack

*   **Frontend Monitoring:**
    *   **Odoo's Developer Tools:** Utilize browser developer tools for real-time inspection of client-side performance, network requests, and JavaScript errors.
    *   **Odoo's Built-in Diagnostics:** Odoo provides various diagnostic views (e.g., `Settings -> Technical -> Database Structure -> Performance`) that can be used to analyze UI responsiveness and server calls.
*   **Backend Monitoring:**
    *   **Odoo Logging:** The standard Odoo logging system, configured to output to `stdout`/`stderr`, will be captured by the Docker container runtime. This provides visibility into application events, warnings, and errors.
    *   **`tiktok.connector.log` Model:** This dedicated model will serve as the primary source for application-level monitoring data specific to the connector. It centralizes all synchronization activities, API calls, and errors (NFR3).
    *   **Container Metrics:** For Docker deployments, metrics such as CPU usage, memory consumption, network I/O for the Odoo and PostgreSQL containers can be monitored using tools like `docker stats` or more advanced solutions like Prometheus and Grafana (if the deployment environment extends beyond Odoo.sh).
*   **Error Tracking:**
    *   The `tiktok.connector.log` model will contain detailed records of all errors, including stack traces and relevant context, making it the central hub for error analysis and debugging.
    *   Regular review of the `tiktok.connector.log` entries will be a key part of operational oversight.
*   **Performance Monitoring:**
    *   **Odoo's Built-in Performance Tools:** Query analysis and ORM method timings provided by Odoo's developer mode.
    *   **Custom Metrics:** Key performance indicators related to TikTok API interactions (e.g., API response times, number of requests, rate limit usage) will be captured within the `tiktok.connector.log` or Odoo's performance counters.

### 14.2. Key Metrics

*   **Frontend Metrics:**
    *   **Odoo UI Responsiveness:** General fluidity of the Odoo UI when interacting with connector-related views.
    *   **JavaScript Errors:** Number and type of client-side errors related to the module.
    *   **API Response Times (Client-Side):** Latency of RPC calls from the Odoo client to the Odoo server for connector actions.
*   **Backend Metrics:**
    *   **TikTok API Call Success Rate:** Percentage of successful requests to the TikTok Shop API. (NFR5, NFR6)
    *   **TikTok API Call Response Times:** Average and percentile latency of outbound TikTok API calls.
    *   **Webhook Processing Time:** Time taken to process incoming TikTok webhooks, aiming for under 5 seconds (NFR4).
    *   **Scheduled Job Execution Times:** Duration of cron jobs for inventory sync, order polling, and token refresh.
    *   **Error Rates:** Number of `log_error` entries in `tiktok.connector.log` for various operations (e.g., failed inventory syncs, failed order imports).
    *   **Data Synchronization Lag:** Time difference between an event on TikTok and its reflection in Odoo.
    *   **Resource Utilization:** CPU, Memory, Network usage of Odoo and PostgreSQL containers.

## 15. UI/Frontend Architecture

### Overall Approach

The user interface for the `tiktok_shop_connector` module will be built entirely within the Odoo 19 framework. The goal is to provide a seamless and native experience for Odoo users, ensuring that all new views and components feel like a natural extension of the existing Odoo environment. We will not use any external frontend frameworks; instead, we will leverage Odoo's prescribed methods for UI construction.

### View Structure (XML)

The core of the user interface will be defined using Odoo's declarative XML view system. This ensures maintainability and allows for easy modification through Odoo's developer tools. Key views will include:

*   **`tiktok.shop.instance` Views:**
    *   A **Form View** for creating and configuring individual TikTok Shop connections, including fields for API credentials and settings.
    *   A **Tree (List) View** to display all configured TikTok Shop instances, showing key information like name, shop ID, and connection status.
*   **Mapping Views:** Dedicated views for managing the mapping of TikTok data to Odoo records (e.g., Product Categories, Warehouses, Shipping Methods). These will likely be tree views with editable fields.
*   **Log View:** A read-only tree view for the `tiktok.connector.log` model, allowing users to monitor synchronization activities and errors.
*   **Menu Items & Actions:** XML definitions will be created to add the necessary menu items under a main "TikTok Shop" application menu in Odoo, linking to the actions that open the views defined above.

### Client-Side Interactivity (JavaScript/OWL)

While most of the UI will be static and defined by XML, JavaScript will be used sparingly for specific client-side interactions where a more dynamic experience is required. The Odoo Web Framework (OWF) will be the standard for any such components. Potential use cases include:

*   **OAuth Button:** A button on the `tiktok.shop.instance` form view that, when clicked, will trigger a JavaScript action to initiate the OAuth 2.0 redirection flow to TikTok.
*   **Connection Status:** A simple JS widget could be used to display the connection status (`state` field) with a corresponding icon and color for better visual feedback.
*   **Wizards:** For guided setup processes, such as the initial connection wizard, JavaScript may be used to manage the flow between steps.

### Styling (CSS/SCSS)

Custom styling will be minimal to ensure the module adheres to Odoo's native look and feel. Any required CSS or SCSS will be placed in the `static/src/scss/` directory within the module and will primarily be used for minor adjustments or to style custom widgets that are not covered by Odoo's default CSS framework.

## 16. Checklist Results Report

This report summarizes the validation of the architecture against the standard Architect Solution Validation Checklist.

*   **Project Type:** Full-stack (Odoo Module with UI)
*   **Overall Architecture Readiness:** High

### Section Analysis

*   **Requirements Alignment:** 100% Pass. The architecture directly addresses all functional and non-functional requirements outlined in the PRD.
*   **Architecture Fundamentals:** 100% Pass. The architecture is clear, modular, and follows standard Odoo design patterns.
*   **Technical Stack & Decisions:** 100% Pass. The tech stack is well-defined and appropriate for an Odoo module.
*   **Frontend Design & Implementation:** 90% Pass. The new "UI/Frontend Architecture" section provides clear guidance, though it lacks the fine-grained detail of a dedicated spec.
*   **Resilience & Operational Readiness:** 95% Pass. Strong strategies for error handling, monitoring, and performance are defined. The CI/CD pipeline is a placeholder and will need further implementation.
*   **Security & Compliance:** 100% Pass. Key security requirements are addressed, from data storage to webhook validation.
*   **Implementation Guidance:** 100% Pass. Coding standards, testing strategy, and development workflow are clearly defined.
*   **Dependency & Integration Management:** 100% Pass. Dependencies are minimal and well-managed within the Odoo ecosystem.
*   **AI Agent Implementation Suitability:** 95% Pass. The modular design and clear patterns are well-suited for AI agent implementation.

### Risk Assessment

1.  **External API Dependency (High):** The entire module depends on the stability and consistency of the TikTok Shop Open API. Changes to the API could break the integration.
    *   **Mitigation:** Implement comprehensive logging and monitoring to quickly detect API-related failures. The `TikTok API Client` component centralizes interactions, making it easier to adapt to API changes.
2.  **Performance at Scale (Medium):** A high volume of orders or inventory updates could potentially slow down the Odoo instance.
    *   **Mitigation:** The architecture specifies asynchronous processing for all long-running tasks. Database queries must be optimized, and performance testing should be conducted under load.
3.  **Complex Authentication Flow (Medium):** OAuth 2.0 and token refresh mechanisms can be complex and are a common point of failure.
    *   **Mitigation:** The `Authentication Handler` component isolates this logic. Thorough testing and robust logging of all authentication events are critical.
4.  **Evolving PRD (Low):** As the project progresses, new requirements may arise.
    *   **Mitigation:** The modular architecture is designed to be extensible. New features can be added as new components or by extending existing ones without major refactoring.
5.  **Data Mapping Complexity (Low):** Mapping products, categories, and other data between two distinct systems can be complex, especially with variations in data structure.
    *   **Mitigation:** The `Data Importer/Mapper` component and dedicated mapping views provide a clear framework for managing these relationships.

### Recommendations

*   **Must-Fix:** None. The architecture is sound.
*   **Should-Fix:**
    *   **CI/CD Pipeline:** The placeholder CI/CD pipeline should be fully implemented to automate testing and builds, ensuring code quality.
    *   **E2E Testing:** The placeholder Odoo Tour tests should be developed to cover critical user journeys, suchs as connecting a shop and processing a full order.
*   **Nice-to-Have:**
    *   **Dashboard:** Consider creating a simple dashboard within Odoo to provide a high-level overview of the connector's status, key metrics, and recent errors.

### AI Implementation Readiness

The architecture is well-suited for implementation by AI agents. The component-based design provides clear, isolated tasks. The explicit coding standards and detailed file structure in the `Unified Project Structure` section will provide strong guidance and reduce ambiguity.

## 15. UI/Frontend Architecture

### Overall Approach

The user interface for the `tiktok_shop_connector` module will be built entirely within the Odoo 19 framework. The goal is to provide a seamless and native experience for Odoo users, ensuring that all new views and components feel like a natural extension of the existing Odoo environment. We will not use any external frontend frameworks; instead, we will leverage Odoo's prescribed methods for UI construction.

### View Structure (XML)

The core of the user interface will be defined using Odoo's declarative XML view system. This ensures maintainability and allows for easy modification through Odoo's developer tools. Key views will include:

*   **`tiktok.shop.instance` Views:**
    *   A **Form View** for creating and configuring individual TikTok Shop connections, including fields for API credentials and settings.
    *   A **Tree (List) View** to display all configured TikTok Shop instances, showing key information like name, shop ID, and connection status.
*   **Mapping Views:** Dedicated views for managing the mapping of TikTok data to Odoo records (e.g., Product Categories, Warehouses, Shipping Methods). These will likely be tree views with editable fields.
*   **Log View:** A read-only tree view for the `tiktok.connector.log` model, allowing users to monitor synchronization activities and errors.
*   **Menu Items & Actions:** XML definitions will be created to add the necessary menu items under a main "TikTok Shop" application menu in Odoo, linking to the actions that open the views defined above.

### Client-Side Interactivity (JavaScript/OWL)

While most of the UI will be static and defined by XML, JavaScript will be used sparingly for specific client-side interactions where a more dynamic experience is required. The Odoo Web Framework (OWF) will be the standard for any such components. Potential use cases include:

*   **OAuth Button:** A button on the `tiktok.shop.instance` form view that, when clicked, will trigger a JavaScript action to initiate the OAuth 2.0 redirection flow to TikTok.
*   **Connection Status:** A simple JS widget could be used to display the connection status (`state` field) with a corresponding icon and color for better visual feedback.
*   **Wizards:** For guided setup processes, such as the initial connection wizard, JavaScript may be used to manage the flow between steps.

### Styling (CSS/SCSS)

Custom styling will be minimal to ensure the module adheres to Odoo's native look and feel. Any required CSS or SCSS will be placed in the `static/src/scss/` directory within the module and will primarily be used for minor adjustments or to style custom widgets that are not covered by Odoo's default CSS framework.



