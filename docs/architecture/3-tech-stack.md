# 3. Tech Stack

This section defines the definitive technology selection for the entire project. This table is the single source of truth - all development must use these exact versions.

## 3.1. Technology Stack Table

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
