# Stage 1

## Approach
Notifications are fetched from the provided API and ranked using a priority score
combining **type weight** (Placement > Result > Event) and **recency**.

## Priority Algorithm
- Placement: weight 3
- Result: weight 2  
- Event: weight 1
- Sort by weight first, then by timestamp descending
- Slice top N (default 10)

## How New Notifications Are Handled
Since the API is live and new notifications keep coming in, the app re-fetches
on a timed interval (e.g. every 30s) and re-ranks. No database storage needed.

## Architecture
[See diagram in repo]

## Logging
Every API call, error, and key user action is logged via the logging middleware
to the evaluation log API with appropriate stack/level/package/message fields.