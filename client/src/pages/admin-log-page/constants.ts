export const MOCKED_LOGS = `[2026-01-09 14:02:11] INFO  DromConnector        Connector initialized
[2026-01-09 14:02:11] INFO  DromConnector        Loading parser configuration
[2026-01-09 14:02:12] INFO  DromConnector        Parser configuration loaded successfully

[2026-01-09 14:02:14] INFO  DromHealthCheck      Checking Drom platform availability
[2026-01-09 14:02:14] INFO  DromHealthCheck      Platform status: OK
[2026-01-09 14:02:14] INFO  DromHealthCheck      Response time: 428 ms

[2026-01-09 14:03:01] INFO  HTTP                GET /api/catalog/brands 200 (31 ms)
[2026-01-09 14:03:03] INFO  HTTP                GET /api/catalog/models?brand=Toyota 200 (38 ms)
[2026-01-09 14:03:05] INFO  HTTP                GET /api/catalog/parts?model=Camry 200 (44 ms)

[2026-01-09 14:03:12] INFO  HTTP                GET /api/search?brand=Toyota&model=Camry&part=FrontBumper
[2026-01-09 14:03:12] INFO  DromSearchService   Search request forwarded to Drom
[2026-01-09 14:03:12] INFO  DromSearchService   Search query normalized: "Toyota Camry Front Bumper"

[2026-01-09 14:03:13] INFO  DromParser           Starting data collection
[2026-01-09 14:03:14] INFO  DromParser           Pages processed: 1/3
[2026-01-09 14:03:15] INFO  DromParser           Pages processed: 2/3
[2026-01-09 14:03:16] INFO  DromParser           Pages processed: 3/3
[2026-01-09 14:03:16] INFO  DromParser           Total offers collected: 14

[2026-01-09 14:03:17] INFO  DromDataProcessor    Starting data normalization
[2026-01-09 14:03:17] INFO  DromDataProcessor    Invalid offers filtered: 2
[2026-01-09 14:03:17] INFO  DromDataProcessor    Duplicate offers merged: 3

[2026-01-09 14:03:18] INFO  DromAnalytics        Calculating price statistics
[2026-01-09 14:03:18] INFO  DromAnalytics        Price range: min=6500, max=13800
[2026-01-09 14:03:18] INFO  DromAnalytics        Average price calculated: 9600

[2026-01-09 14:03:19] INFO  DromCache            Search result cached (TTL=30 min)
[2026-01-09 14:03:19] INFO  HTTP                GET /api/search 200 (684 ms)

[2026-01-09 14:10:00] INFO  DromScheduler        Scheduled data update started
[2026-01-09 14:10:02] INFO  DromScheduler        Updating cached search results
[2026-01-09 14:10:06] INFO  DromScheduler        Scheduled update completed successfully

[2026-01-09 14:18:44] WARN  DromParser           Partial content received (missing price field)
[2026-01-09 14:18:44] INFO  DromParser           Skipping invalid offer

[2026-01-09 14:25:10] ERROR DromParser           Parsing error: unexpected HTML structure
[2026-01-09 14:25:10] INFO  DromParser           Fallback selector applied successfully

[2026-01-09 14:30:00] INFO  DromHealthCheck      Platform status: OK
[2026-01-09 14:30:00] INFO  DromHealthCheck      Average response time: 402 ms
`;
