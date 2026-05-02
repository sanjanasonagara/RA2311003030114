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

---

# Stage 2

## Approach
A full responsive React application built with Material UI that displays
all notifications with filtering and pagination, alongside the Priority
Inbox from Stage 1.

## Features Implemented
- Two pages: Priority Inbox and All Notifications
- Navigation bar to switch between pages
- Filter by notification type (Placement, Result, Event)
- Pagination using limit and page query parameters
- New vs already viewed notifications (highlighted with NEW badge)
- Fully responsive — works on desktop and mobile

## New vs Viewed Notifications
Notification IDs are stored in localStorage after first load.
On subsequent loads, any ID not in localStorage is marked as NEW
and highlighted with a purple border and NEW badge.

## Responsive Design
- Material UI Container, Card, Chip, ToggleButtonGroup used throughout
- Layout adapts to mobile screen sizes automatically
- Tested on desktop and iPhone 12 Pro (Chrome DevTools)

## API Query Parameters Used
- limit: number of notifications per page
- page: current page number
- notification_type: filter by Event, Result, or Placement

## Logging in Stage 2
Log() is called on:
- All Notifications page load
- Every filter change
- Every page change
- Fetch success and error

## Demo Video
[Click here to watch demo](https://drive.google.com/file/d/1pECITZ2kapemX2FR9HXv3Pw046qNDBn2/view?usp=sharing)
