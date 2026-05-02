# Stage 1

## Approach
Notifications are fetched from the provided REST API and ranked using a
priority scoring system based on type weight and recency.

## Priority Algorithm
- Placement: weight 3 (highest priority)
- Result: weight 2
- Event: weight 1 (lowest priority)
- Sorted by weight first, then by Timestamp descending
- Top N results sliced (default 10)

## How New Notifications Are Handled
The app re-fetches from the live API on every load. Since new notifications
keep coming in, the priority ranking is always recalculated fresh. No
database or local storage is used for notification data.

## Logging
Every key action is logged via the logging middleware to the evaluation
log API with appropriate stack, level, package, and message fields.
Log() is called on:
- Page load
- API fetch start
- API fetch success
- API fetch error
- Filter changes
- Pagination changes

## Architecture
React App (Vite)
  ├── pages/
  │   ├── PriorityInbox.jsx   → fetches + ranks top 10
  │   └── AllNotifications.jsx → fetches with filter/pagination
  ├── api/
  │   └── notifications.js    → handles API calls with auth token
  └── utils/
      ├── log.js              → logging middleware (POST to log API)
      └── priority.js         → priority ranking algorithm