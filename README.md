# Next.js API Proxy & Common Issues

## Overview
This project demonstrates how to build a Next.js application that fetches data from an external API, handles CORS issues, and documents best practices for working with APIs in Next.js (App Router).

---

## Common Error Encountered

### CORS Error
**Error Message:**
```
Access to fetch at 'https://bored-api.appbrewery.com/random' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

**Cause:**
Browsers block requests to external APIs that do not allow cross-origin requests. This is a security feature called CORS (Cross-Origin Resource Sharing).

**Solution:**
Use a Next.js API route as a proxy. The browser fetches from your own server, which fetches from the external API server-side (not blocked by CORS).

A proxy is an intermediary that sits between a client and a server. When you use a proxy, your requests go to the proxy first, and the proxy forwards them to the destination server. The server’s response then goes back through the proxy to you.

In web development:

A proxy can help bypass restrictions like CORS, hide your identity, or filter/modify requests and responses.
In your Next.js project, the API route acts as a proxy: your browser requests data from your server, and your server fetches data from the external API, then returns it to your browser.

---
## Note Better
GET is the function name, but it’s also special in Next.js API routes (App Router).

What’s happening:
1. export async function GET()
This exports a function named GET. In Next.js API routes (with the new App Router), the function name (GET, POST, etc.) matches the HTTP method.
When your browser makes a GET request to /api/bored, Next.js automatically calls the exported GET function.

2. Inside the function:

- It fetches data from the external API.
- It parses the response as JSON.
- It returns the data using NextResponse.json(data), which sends a JSON response back to the browser.
Summary:
- `GET` is both the function name and the handler for GET requests.
- Next.js uses the function name to match the HTTP method.
- You can also export `POST`, `PUT`, etc., for other HTTP methods.
  
---

## How to Proxy API Requests in Next.js

1. **Create an API Route**
   - Example: `app/api/bored/route.ts`
   ```ts
   import { NextResponse } from "next/server";

   export async function GET() {
     const response = await fetch("https://bored-api.appbrewery.com/random");
     const data = await response.json();
     return NextResponse.json(data);
   }
   ```

2. **Fetch from the API Route in your Client Component**
   ```js
   const response = await fetch("/api/bored");
   const data = await response.json();
   ```

---

## Handling All HTTP Methods in Next.js API Routes

You can export functions named after HTTP methods in your API route file:

```ts
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({ message: "GET request received" });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ message: "POST request received", data: body });
}

export async function PUT(request: Request) {
  const body = await request.json();
  return NextResponse.json({ message: "PUT request received", updated: body });
}

export async function DELETE(request: Request) {
  return NextResponse.json({ message: "DELETE request received" });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  return NextResponse.json({ message: "PATCH request received", patched: body });
}
```

---

## Best Practices for Working with APIs in Next.js

- **Use API routes as proxies** to avoid CORS issues.
- **Handle errors gracefully** in both server and client code.
- **Document your API endpoints** and expected request/response formats.
- **Keep sensitive logic and keys server-side** (never expose secrets in client code).
- **Use environment variables** for API URLs and keys.
- **Test API routes** using tools like Postman or curl.

---

## Troubleshooting
- If you encounter CORS errors, always try using a server-side proxy.
- If your service worker from a previous PWA project interferes, unregister it in your browser’s DevTools.
- Use different ports for different projects to avoid service worker conflicts.

---

## Resources
- [Next.js API Routes Documentation](https://nextjs.org/docs/app/building-your-application/routing/api-routes)
- [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [React Hydration Mismatch](https://react.dev/link/hydration-mismatch)

---

## Author
GitHub Copilot
