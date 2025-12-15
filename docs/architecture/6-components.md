# 6. Components

## 6.1. TikTok API Client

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

## 6.2. Authentication Handler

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

## 6.3. Data Importer/Mapper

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

## 6.4. Inventory Synchronizer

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

## 6.5. Order Importer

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

## 6.6. Order Status Updater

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

## 6.7. Webhook Controller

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

## 6.8. Logging Service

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
