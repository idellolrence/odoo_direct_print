# 7. Unified Project Structure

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

# 8. Development Workflow

## 8.1. Local Development Setup

The `tiktok_shop_connector` project utilizes Docker and Docker Compose for local development, providing a consistent and isolated environment.

### Prerequisites

```bash