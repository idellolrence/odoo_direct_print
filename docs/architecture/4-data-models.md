# 4. Data Models

## 4.1. TikTok Shop Instance Configuration (`tiktok.shop.instance`)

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

## 4.2. TikTok Product Category (`tiktok.product.category`)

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

## 4.3. TikTok Warehouse (`tiktok.warehouse`)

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

## 4.4. TikTok Shipping Method (`tiktok.shipping.method`)

**Purpose:** To store shipping method information imported from TikTok Shop. This allows for mapping TikTok's shipping options to Odoo's native `delivery.carrier` models, ensuring accurate shipping cost calculation and order fulfillment tracking.

**Key Attributes (Odoo Fields):**

*   `name`: `fields.Char`, required - The name of the shipping method as it appears on TikTok.
*   `tiktok_shipping_method_id`: `fields.Char`, required, unique - The unique identifier for the shipping method from the TikTok API.
*   `shop_id`: `fields.Many2one` to `tiktok.shop.instance`, required - Links the shipping method to the specific TikTok shop it was imported from.
*   `odoo_carrier_id`: `fields.Many2one` to `delivery.carrier` - The corresponding Odoo delivery carrier. This field is key for mapping and rate calculation.

**Relationships:**

*   A `tiktok.shipping.method` belongs to exactly one `tiktok.shop.instance`.
*   A `tiktok.shipping.method` can be mapped to one `delivery.carrier` in Odoo.

## 4.5. Synchronization Log (`tiktok.connector.log`)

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
