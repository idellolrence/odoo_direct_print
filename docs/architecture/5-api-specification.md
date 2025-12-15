# 5. API Specification

## 5.1. Outbound API Consumption

The Odoo `tiktok_shop_connector` module will consume the TikTok Shop Open API, which is primarily a RESTful API. All interactions with the TikTok API will be handled by a dedicated service layer within the Odoo module. This layer will manage authentication (OAuth 2.0 token management, including refresh, as per PRD), request formatting, response parsing, and error handling.

## 5.2. Inbound Webhook Endpoint Specification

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
