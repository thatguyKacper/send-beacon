## Reliable Data Transmission using the Beacon API

Standard HTTP requests (via `fetch` or `XMLHttpRequest`) rely on an active page session to receive a response. Consequently, requests initiated when a user leaves a website (page unload) often fail to complete.

The `navigator.sendBeacon` interface provides a mechanism for "fire-and-forget" requests, making it ideal for sending analytics or diagnostic data.

### Key Characteristics

- **Reliability at Unload:** The browser schedules the data transmission asynchronously. This ensures the request completes even if the page closes or navigates away immediately.

- **Fire-and-Forget:** Unlike standard methods, `sendBeacon` does not wait for a server response. It returns a simple boolean value (`true` or `false`) to indicate if the request was successfully queued.

- **Request Type:** This method exclusively sends POST requests. Data, such as arrays of user interactions, is sent within the request body.