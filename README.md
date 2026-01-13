# email# Gmail API Email Sender (Node.js)

A Node.js application to send emails using the Gmail API. Includes both a CLI script and a REST API server with Swagger UI.

## Prerequisites

1.  **Node.js**: Ensure you have Node.js installed.
2.  **Google Cloud Project**:
    *   Go to the [Google Cloud Console](https://console.cloud.google.com/).
    *   Create a new project.
    *   Enable the **Gmail API**.
    *   Go to **APIs & Services > OAuth consent screen**. Configure it (use "External" and add yourself as a test user if you're not an organization user).
    *   Go to **APIs & Services > Credentials**.
    *   Click **Create Credentials > OAuth client ID**.
    *   Select **Web application** as the application type.
    *   Under **Authorized redirect URIs**, add: `http://localhost:3000/oauth2callback`
    *   Download the JSON file and rename it to `credentials.json`.
    *   Place `credentials.json` in the root of this project.

## Installation

```bash
npm install
```

## Usage

### Option 1: CLI Script

1.  Edit `index.js` and update the `to` field in the `main` function with a recipient email address.
2.  Run the application:
    ```bash
    node index.js
    ```
3.  On the first run, a URL will be printed in the terminal. Open it in your browser to authorize the application.
4.  Once authorized, a `token.json` file will be created, and an email will be sent.

### Option 2: REST API Server with Swagger UI

1.  Start the server:
    ```bash
    node server.js
    ```
2.  Access the Swagger UI at: `http://localhost:3000/api-docs`
3.  Use the interactive interface to test the API, or send requests via curl:
    ```bash
    curl -X POST http://localhost:3000/send-email \
      -H "Content-Type: application/json" \
      -d '{
        "to": "recipient@example.com",
        "subject": "Hello from API",
        "body": "<h1>Test Email</h1><p>Sent via API!</p>"
      }'
    ```

## API Endpoints

*   `POST /send-email` - Send an email (requires: to, subject, body)
*   `GET /health` - Health check endpoint
*   `GET /api-docs` - Swagger UI documentation

## Files

*   `index.js`: CLI script for sending emails.
*   `server.js`: Express server with REST API and Swagger UI.
*   `auth.js`: Utility for handling OAuth2 authentication and token management.
*   `credentials.json`: Your Google API credentials (you must provide this).
*   `token.json`: Generated after the first authorization.

