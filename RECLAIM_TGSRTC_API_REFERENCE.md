# Reclaim TGSRTC API reference

Researched: **28 December 2026**. Intended for this app's nearby buses, stops, journey search, service icons, map markers, and route polylines.

## Contents

1. [Conventions and coverage](#1-conventions-and-coverage)
2. [Recommended integration order](#2-recommended-integration-order)
3. [Transit REST APIs](#3-transit-rest-apis)
4. [Statewide real-time feeds](#4-statewide-real-time-feeds)
5. [Static timetables, stops, landmarks, and route geometry](#5-static-timetables-stops-landmarks-and-route-geometry)
6. [Related Hyderabad traffic APIs](#6-related-hyderabad-traffic-apis)
7. [MCP and map links](#7-mcp-and-map-links)
8. [Errors, freshness, and integration pitfalls](#8-errors-freshness-and-integration-pitfalls)
9. [Sources and verification scope](#9-sources-and-verification-scope)

## 1. Conventions and coverage

### Base URLs

| Purpose                       | Base URL                               |
| ----------------------------- | -------------------------------------- |
| Rider-facing transit REST API | `https://api.reclaim.city/transit/v1`  |
| TGSRTC map and files          | `https://maps.reclaim.city/tgsrtc`     |
| Static GTFS catalog/downloads | `https://maps.reclaim.city/gtfs`       |
| Traffic REST API              | `https://api.reclaim.city/traffic/v1`  |
| Transit MCP                   | `https://api.reclaim.city/transit/mcp` |

**Authentication:** no API key or signup for the documented public reads.

**Request body:** all REST and data-download endpoints listed here use **GET with no request body**. Supply inputs in the URL query string, or Axios `params`. The JSON parameter examples below are query objects, **not POST bodies**. MCP uses a separate JSON-RPC protocol described in section 7.

**Responses:** REST responses are JSON; traffic features are GeoJSON; `.pb` files are binary Protocol Buffers; `.zip` downloads contain GTFS CSV files.

**System selection:** use `system=tgsrtc` explicitly. Published aliases include `telangana` and `tsrtc`. `hyderabad` is a separate system with official city timetable data but **no live buses/arrivals** in the checked systems response. Do not accidentally use it instead of `tgsrtc` for live tracking.

**Coordinates:** transit query parameters use `lat` and `lon`, not `lng`. Named points use the string `"latitude,longitude"`. GeoJSON coordinates use **`[longitude, latitude]`**. Expo map coordinates use `{ latitude, longitude }`.

**Time:** user-facing times are IST (`Asia/Kolkata`). Epoch timestamps are seconds, not JavaScript milliseconds. Protobuf JSON can represent timestamps as strings. GTFS times may exceed `24:00:00` for trips continuing after midnight.

**Examples:** blocks marked _observed excerpt_ preserve selected fields from responses fetched on the research date; omitted fields/rows are not represented as a complete response. Values, counts, IDs, and availability change. Blocks marked _illustrative_ describe a request or structure, not a live result. Reclaim's OpenAPI describes most success bodies as generic objects, so these samples are not exhaustive schemas.

**Coverage:** GPS coverage, timetable coverage, stop coverage, and matched route coverage differ. An empty planner result does not prove that no physical buses run there. A nearby GPS observation is not proof that the bus serves the requested origin/destination.

## 2. Recommended integration order

1. Discover capabilities using `systems?query=tgsrtc`.
2. Get the user's coordinates with the app's location service.
3. Fetch `stops` near those coordinates for the Nearby Stops section.
4. Fetch `buses` near those coordinates for Nearby Buses and map markers.
5. Resolve chosen places/stops and call `plan` with `from` and `to`.
6. Call `departures` at the boarding stop for timetable and available live arrivals.
7. Call `route` to show direction-specific stops and schedule information.
8. Track a selected registration with `buses?bus=...`.
9. For statewide markers/service-type icons, join `rt/vehicle_positions.json` to `rt/vehicles_info.json` by vehicle ID.
10. For bus-route polylines, join the matched trip to GTFS `trips.txt` and `shapes.txt`; do not join only the two endpoint coordinates.
11. Optionally add traffic alerts/speed layers and feed-health indicators.

### App feature mapping

| App feature                     | Recommended source                                            |
| ------------------------------- | ------------------------------------------------------------- |
| Nearby bus cards                | `/transit/v1/buses` → `buses`                                 |
| Nearby stop cards               | `/transit/v1/stops` → `stops`                                 |
| Stop departures / ETA           | `/transit/v1/departures` → `timetable`, available `live` data |
| Origin → destination journey    | `/transit/v1/plan` → `options`                                |
| Route stop list                 | `/transit/v1/route` → `directions[].stops`                    |
| Statewide GPS markers           | `/tgsrtc/rt/vehicle_positions.json` → `entity[].vehicle`      |
| Service-specific bus icons      | `/tgsrtc/rt/vehicles_info.json` → `v[vehicleId].service`      |
| Actual published route geometry | GTFS `trips.txt.shape_id` → `shapes.txt`                      |
| Traffic overlay                 | `/traffic/v1/hyderabad/alerts`, `/speeds`                     |

## 3. Transit REST APIs

Every endpoint in this section: **GET**, no body, response `application/json`. Query parameters are optional unless marked required. Using `system=tgsrtc` is recommended even where the spec allows inference from coordinates.

### 3.1 Discover systems — `/systems`

**URL:** `https://api.reclaim.city/transit/v1/systems`

| Query        | Type   | Meaning                                  |
| ------------ | ------ | ---------------------------------------- |
| `query`      | string | Filter by city, state, operator, or name |
| `lat`, `lon` | number | Filter by a point; supply together       |

```bash
curl 'https://api.reclaim.city/transit/v1/systems?query=tgsrtc'
```

Observed excerpt (two matching systems; capabilities shortened):

```json
{
  "count": 2,
  "systems": [
    {
      "id": "hyderabad",
      "name": "Hyderabad (TGSRTC city, official open data)",
      "live_buses": false,
      "live_arrivals": false
    },
    {
      "id": "tgsrtc",
      "name": "TGSRTC (Telangana, statewide)",
      "live_buses": true,
      "live_arrivals": true,
      "timetable_tools": true,
      "planner_on_map": true,
      "alerts": true
    }
  ]
}
```

Other fields include map URL, state, kind, and `llms_txt`. Pass the returned `id` as `system` to later calls.

### 3.2 Find stops or landmarks — `/stops`

**URL:** `https://api.reclaim.city/transit/v1/stops`

| Query        | Type/range    | Meaning                                         |
| ------------ | ------------- | ----------------------------------------------- |
| `system`     | string        | `tgsrtc`                                        |
| `q`          | string        | Fuzzy stop/place name, or `lat,lon`             |
| `lat`, `lon` | number        | Nearby-stop search; approximately 1 km coverage |
| `limit`      | integer, 1–25 | Maximum returned results                        |

Supply a search name or coordinate pair; do not assume an empty search lists all stops.

```bash
# Search by name
curl -G 'https://api.reclaim.city/transit/v1/stops' \
  --data-urlencode 'system=tgsrtc' --data-urlencode 'q=JBS' --data-urlencode 'limit=5'

# Search near a point
curl 'https://api.reclaim.city/transit/v1/stops?system=tgsrtc&lat=17.4484&lon=78.4969&limit=1'
```

Observed nearby response excerpt:

```json
{
  "system": "tgsrtc",
  "map": "https://maps.reclaim.city/tgsrtc/",
  "near": { "lat": 17.4484, "lon": 78.4969, "landmark": "JBS" },
  "stops": [
    {
      "id": "VgDlJTb0",
      "name": "Jbs",
      "lat": 17.44794,
      "lon": 78.49668,
      "walk_m": 73,
      "walk_min": 1,
      "routes": ["290U", "219I", "AL", "90L", "24B", "24B/281", "211M", "23GF/K"],
      "routes_count": 81,
      "map": "https://maps.reclaim.city/tgsrtc/?stop=17.44794,78.49668"
    }
  ]
}
```

`routes` can be a preview: `routes_count` may be larger. Walking fields are optional estimates. Preserve the stop ID for departures. Handle `stops: []` normally. Name lookup may include landmarks rather than only physical bus stops.

### 3.3 Departures and live arrivals — `/departures`

**URL:** `https://api.reclaim.city/transit/v1/departures`

| Query               | Type/range      | Meaning                                                                                 |
| ------------------- | --------------- | --------------------------------------------------------------------------------------- |
| `system`            | string          | `tgsrtc`                                                                                |
| `stop` **required** | string          | Stop ID, name, or `lat,lon`; point resolution may include the twin stop across the road |
| `time`              | string          | `HH:MM` or `12 pm`, IST; default now                                                    |
| `window_min`        | integer, 10–360 | Window after time; documented default 60                                                |
| `route`             | string          | Route number or prefix                                                                  |
| `to`                | string          | Destination name, stop ID, or `lat,lon`; keep services going on to it                   |
| `limit`             | integer, 1–80   | Departure result limit                                                                  |

```bash
curl 'https://api.reclaim.city/transit/v1/departures?system=tgsrtc&stop=JBS&time=09:00&window_min=60&limit=1'
```

Observed excerpt (route summary shortened to one row):

```json
{
  "system": "tgsrtc",
  "stop": {
    "name": "Jubilee Bus Station",
    "stop_ids": ["gVRyRzSN", "dtGFrCA2", "VgDlJTb0"],
    "lat": 17.4484,
    "lon": 78.4969
  },
  "time": { "from": "09:00", "to": "10:00", "timezone": "Asia/Kolkata (IST)" },
  "live": { "note": "live predictions are only given for the next 30 minutes or so; this answer is the timetable" },
  "timetable": {
    "routes": [
      {
        "route": "290U",
        "towards": "Hayathnagar Bus Station",
        "departures": 15,
        "first": "09:00",
        "last": "10:00",
        "every_min": 4
      }
    ],
    "departures": [
      { "at": "08:59", "route": "25A", "towards": "Secunderabad Railway Station", "ride_to_last_stop_min": 6 }
    ],
    "more": 233
  }
}
```

The observed `08:59` row is retained as returned, despite requesting `09:00`; do not silently assume exact boundary filtering. `limit=1` did not limit the route-summary array to one. `every_min` can be null. With `to`, documented rows may include `arrives` and `ride_min`. The `live` object is conditional; do not assume it always contains an arrivals array. Timetable times are not GPS predictions.

### 3.4 Plan a journey — `/plan`

**URL:** `https://api.reclaim.city/transit/v1/plan`

| Query               | Type/range   | Meaning                                 |
| ------------------- | ------------ | --------------------------------------- |
| `system`            | string       | `tgsrtc`                                |
| `from` **required** | string       | Origin name, stop ID, or `lat,lon`      |
| `to` **required**   | string       | Destination name, stop ID, or `lat,lon` |
| `time`              | string       | IST departure time; default now         |
| `arrive_by`         | boolean      | If true, time means latest arrival      |
| `max`               | integer, 1–6 | Maximum journey options                 |

```bash
curl -G 'https://api.reclaim.city/transit/v1/plan' \
  --data-urlencode 'system=tgsrtc' \
  --data-urlencode 'from=Secunderabad Railway Station' \
  --data-urlencode 'to=Patny Twd Begumpet' \
  --data-urlencode 'time=09:00' --data-urlencode 'max=1'
```

Observed success excerpt:

```json
{
  "system": "tgsrtc",
  "from": { "name": "Secunderabad Railway Station", "lat": 17.43426, "lon": 78.50158 },
  "to": { "name": "Patny", "lat": 17.44335, "lon": 78.49644 },
  "time": { "leave_after": "09:00", "timezone": "Asia/Kolkata (IST)" },
  "options": [
    {
      "label": "Best",
      "leave": "09:00",
      "arrive": "09:03",
      "total_min": 3,
      "walk_min": 0,
      "wait_min": 0,
      "ride_min": 3,
      "changes": 0,
      "legs": [
        {
          "bus": "47L",
          "towards": "Manikonda",
          "board": "Secunderabad Railway Station",
          "board_stop_id": "u3bvsFOc",
          "board_at": "09:00",
          "alight": "Patny",
          "alight_stop_id": "ok41NPb5",
          "arrive_at": "09:03",
          "stops": 1,
          "every_min": 3
        }
      ]
    }
  ]
}
```

Legs can vary with walking/transfers. `legs[].bus` here is a **route label**, not a vehicle registration. Inspect resolved `from`/`to` and `also_matched` when names are ambiguous.

For this app's Warangal → Narsampet coordinates:

```bash
curl 'https://api.reclaim.city/transit/v1/plan?system=tgsrtc&from=17.97389,79.60673&to=17.9253,79.8863&time=09:00&max=1'
```

Observed empty-result excerpt:

```json
{
  "system": "tgsrtc",
  "options": [],
  "found": "no bus journey found for 17.97389,79.60673 to 17.9253,79.8863 at 09:00 within the timetable's window"
}
```

This was HTTP 200, not an API failure. Reverse `from` and `to` for the other direction. The planner uses RAPTOR and a weekday timetable, with approximately 400 m walking transfers. It is not a general driving-directions API and does not guarantee road geometry in its response.

### 3.5 Route details — `/route`

**URL:** `https://api.reclaim.city/transit/v1/route`

| Query                | Type/range     | Meaning                                                                          |
| -------------------- | -------------- | -------------------------------------------------------------------------------- |
| `system`             | string         | `tgsrtc`                                                                         |
| `route` **required** | string         | Displayed bus route number                                                       |
| `stop`               | string         | Ask whether route serves a stop; can add `stops_at` and nearest-stop information |
| `limit_stops`        | integer, 1–300 | Limit stop output                                                                |

```bash
curl 'https://api.reclaim.city/transit/v1/route?system=tgsrtc&route=219&limit_stops=2'
```

Observed excerpt (one of many direction/variant groups):

```json
{
  "system": "tgsrtc",
  "route": "219",
  "directions": [
    {
      "towards": "Patancheruvu Bs",
      "trips_a_day": 599,
      "first": "03:32",
      "last": "22:55",
      "run_min": 80,
      "stops_count": 37,
      "stops": [
        {
          "id": "u3bvsFOc",
          "name": "Secunderabad Railway Station",
          "lat": 17.43426,
          "lon": 78.50158,
          "min_from_start": 0
        },
        { "id": "ok41NPb5", "name": "Patny Twd Begumpet", "lat": 17.44296, "lon": 78.49667, "min_from_start": 3 }
      ],
      "more_stops": 35,
      "map": "https://maps.reclaim.city/tgsrtc/"
    }
  ],
  "live": { "buses_now": 0, "buses": [] }
}
```

Also returns `trips_by_hour` and `source`. There can be more than two direction groups. Stop coordinates alone do not trace every road bend; use GTFS shapes for the full route line.

### 3.6 Live buses — `/buses`

**URL:** `https://api.reclaim.city/transit/v1/buses`

| Query        | Type/range       | Meaning                          |
| ------------ | ---------------- | -------------------------------- |
| `system`     | string           | `tgsrtc`                         |
| `bus`        | string           | Registration or fleet number     |
| `route`      | string           | Filter buses by route            |
| `lat`, `lon` | number           | Nearby location; supply together |
| `radius_m`   | integer, 50–5000 | Nearby search radius in metres   |
| `limit`      | integer, 1–100   | Maximum rows                     |

Use a bus identifier, route, or coordinate pair for the intended lookup. The spec does not define combination precedence; prefer one lookup mode at a time.

```bash
# Nearby buses at Warangal
curl 'https://api.reclaim.city/transit/v1/buses?system=tgsrtc&lat=17.97389&lon=79.60673&radius_m=5000&limit=1'

# Track a registration (replace with one returned by the feed)
curl 'https://api.reclaim.city/transit/v1/buses?system=tgsrtc&bus=TG23Z0011'

# Buses associated with a route
curl 'https://api.reclaim.city/transit/v1/buses?system=tgsrtc&route=219&limit=25'
```

Observed nearby response:

```json
{
  "system": "tgsrtc",
  "feed_age_s": 39,
  "matched": 28,
  "buses": [
    {
      "bus": "TG23Z0011",
      "lat": 17.9741,
      "lon": 79.60659,
      "bearing": 228,
      "speed_kmh": 0,
      "fix_age_s": 232,
      "map": "https://maps.reclaim.city/tgsrtc/b/TG23Z0011",
      "route": "",
      "distance_m": 28
    }
  ],
  "note": "positions are real GPS fixes; fix_age_s says how old each is (a bus at a terminus can go 10 min without one)"
}
```

Important fields:

- `buses` is the array; the complete response is not an array.
- `matched` may exceed the returned array length because of `limit`.
- `feed_age_s` is feed age; `fix_age_s` is that bus's own GPS age.
- `bearing` is degrees; `speed_kmh` is already km/h; `distance_m` is metres.
- `route` may be empty. Service/AC/electric attributes are documented but can be absent; use `vehicles_info.json` for additional known metadata.
- The observed REST bus did **not** contain `id`. Do not require it just because an app interface currently declares it.

Illustrative Axios request (no request body):

```ts
const response = await axios.get("https://api.reclaim.city/transit/v1/buses", {
  params: {
    system: "tgsrtc",
    lat: 17.97389,
    lon: 79.60673,
    radius_m: 5000,
    limit: 25,
  },
  timeout: 15000,
});

if (!Array.isArray(response.data.buses)) {
  throw new Error("Invalid nearby buses response");
}
const buses = response.data.buses;
```

### 3.7 Traffic convenience endpoint — `/alerts`

**URL:** `https://api.reclaim.city/transit/v1/alerts`

| Query        | Type/range     | Meaning                                              |
| ------------ | -------------- | ---------------------------------------------------- |
| `system`     | string         | `tgsrtc`, resolving to traffic city `hyderabad`      |
| `city`       | string         | Explicit traffic city instead of system              |
| `kind`       | enum           | `alerts`, `speeds`, `hotspots`, `cameras`, `summary` |
| `lat`, `lon` | number         | Optional location filter                             |
| `limit`      | integer, 1–100 | Result limit                                         |

```bash
curl 'https://api.reclaim.city/transit/v1/alerts?system=tgsrtc&kind=summary&limit=1'
```

Observed summary excerpt:

```json
{
  "city": "hyderabad",
  "kind": "summary",
  "id": "hyderabad",
  "name": "Hyderabad",
  "state": "Telangana",
  "datasets": {
    "alerts": { "active": 6, "url": "/traffic/v1/hyderabad/alerts" },
    "speeds": { "segments": 10956, "city_median_kmph_now": 21, "url": "/traffic/v1/hyderabad/speeds" },
    "hotspots": { "count": 21, "url": "/traffic/v1/hyderabad/hotspots" }
  }
}
```

Response shape depends on `kind`; do not use one fixed array schema for all kinds. For full filtering and pagination use section 6. Hyderabad police alerts are not statewide traffic coverage, even though the speed dataset uses statewide TGSRTC GPS.

## 4. Statewide real-time feeds

All endpoints in this section use **GET, no request body, no query parameters**. Fetch the full snapshot and filter locally. Files are not paginated.

### 4.1 GPS observations — `rt/vehicle_positions.json` and `.pb`

```bash
curl 'https://maps.reclaim.city/tgsrtc/rt/vehicle_positions.json'
curl -o vehicle_positions.pb 'https://maps.reclaim.city/tgsrtc/rt/vehicle_positions.pb'
```

JSON response: GTFS-Realtime protobuf JSON mapping. Binary response: `application/x-protobuf`, decode as `transit_realtime.FeedMessage` using GTFS-Realtime bindings.

Observed JSON excerpt:

```json
{
  "header": {
    "gtfsRealtimeVersion": "2.0",
    "incrementality": "FULL_DATASET",
    "timestamp": "1798474759",
    "feedVersion": "20260901"
  },
  "entity": [
    {
      "id": "1071724",
      "vehicle": {
        "position": { "latitude": 17.67056, "longitude": 80.89256, "bearing": 73, "speed": 0 },
        "timestamp": "1798474648",
        "vehicle": { "id": "1071724", "label": "TS08Z0247", "licensePlate": "TS08Z0247" }
      }
    }
  ]
}
```

- Position path: `entity[i].vehicle.position`.
- Metadata join key: `entity[i].vehicle.vehicle.id`.
- Plate/label: `vehicle.vehicle.licensePlate` / `label`; preserve the ID separately.
- `position.speed` is **metres/second** in GTFS-Realtime; multiply by 3.6 for km/h.
- Per-bus GPS age: `Date.now() / 1000 - Number(vehicle.timestamp)`.
- A matched vehicle may additionally carry `trip.tripId`, `routeId`, `startDate`, and `scheduleRelationship`. No trip is normal.
- JSON uses camelCase (`tripId`, `licensePlate`); protobuf/generated-language field names may use snake_case.
- `FULL_DATASET` means each fetch is a replacement snapshot, not a delta to append forever.

### 4.2 Predicted stop arrivals — `rt/trip_updates.json` and `.pb`

```bash
curl 'https://maps.reclaim.city/tgsrtc/rt/trip_updates.json'
curl -o trip_updates.pb 'https://maps.reclaim.city/tgsrtc/rt/trip_updates.pb'
```

Same `header` + `entity` envelope as VehiclePositions. Observed **one entity excerpt**:

```json
{
  "id": "tu-1158552",
  "tripUpdate": {
    "trip": {
      "tripId": "tgc-1316140",
      "startDate": "20261228",
      "scheduleRelationship": "SCHEDULED",
      "routeId": "tgc-ehb2-express"
    },
    "stopTimeUpdate": [
      {
        "stopSequence": 29,
        "arrival": { "delay": 6475, "time": "1798474735" },
        "stopId": "tgc-808551",
        "scheduleRelationship": "SCHEDULED"
      }
    ],
    "vehicle": { "id": "1158552", "label": "TS04UD1415" },
    "timestamp": "1798473912"
  }
}
```

`arrival.time` is predicted epoch seconds; `delay` is seconds relative to the matched timetable when known. Join `stopId` to static `stops.txt` and `tripId` to `trips.txt`. VehiclePosition and TripUpdate entity IDs differ; join by nested vehicle ID or trip instance, not top-level `entity.id`.

Not every tracked bus has an update. TGSRTC district services can use `tgc-<serviceId>` trips while the corresponding run is active; city trip matching depends on timetable/stop order. Do not synthesize ETAs for unmatched vehicles. Generic Reclaim documentation describes `NEW` trips on other networks; do not assume TGSRTC emits them.

### 4.3 Vehicle/service metadata — `rt/vehicles_info.json`

```bash
curl 'https://maps.reclaim.city/tgsrtc/rt/vehicles_info.json'
```

Observed excerpt:

```json
{
  "t": 1798474759,
  "network": "tgsrtc",
  "v": {
    "1069637": { "service": "SUPER LUXURY", "trip": "none" },
    "1069651": { "service": "RAJADHANI", "trip": "none" }
  }
}
```

Documented optional fields per vehicle:

| Field                         | Meaning                                                   |
| ----------------------------- | --------------------------------------------------------- |
| `service`                     | Operator service class; useful for icon colour            |
| `ac`, `electric`, `low_floor` | Known vehicle features; omission means unknown, not false |
| `plate`                       | Registration if supplied                                  |
| `operator`, `depot`           | Known operator/depot                                      |
| `status`                      | E.g. `waiting_for_next_trip`, `in_depot`, `no_trip`       |
| `route`, `working`            | Operator route label / map route variant                  |
| `next_stop`                   | Operator-provided next stop                               |
| `next_stop_at`                | Next-stop epoch time if known                             |
| `next_stop_eta`               | Operator's ETA wording/value if present                   |
| `trip`                        | `scheduled`, `new`, or `none`; not itself a trip ID       |

Illustrative join:

```ts
const vehicle = entity.vehicle;
const metadata = vehicleInfo.v[vehicle.vehicle.id];
const service = metadata?.service ?? "Unknown";
```

Never join metadata by array position or assume the registration equals its dictionary key.

### 4.4 Feed health — `rt/status.json`

```bash
curl 'https://maps.reclaim.city/tgsrtc/rt/status.json'
```

Observed excerpt:

```json
{
  "network": "tgsrtc",
  "generated": 1798474759,
  "generated_iso": "2026-12-28T21:49:19+05:30",
  "ok": true,
  "error": null,
  "feed_written": true,
  "feed_time": 1798474759,
  "vehicles": 7661,
  "on_trip": 129,
  "on_route": 129,
  "trip_updates": 98,
  "stop_time_updates": 583,
  "input_buses": 8990,
  "input_time": 1798474756,
  "input_age_s": 3,
  "newest_fix_age_s": 7,
  "static_feed_version": "20260901",
  "last_ok": 1798474759,
  "consecutive_failures": 0,
  "cycle_ms": 1344
}
```

Also contains diagnostic `counters` (dropped stale/invalid buses, match failures, repaired stop times). `generated` is status generation time; `feed_time` is served feed time; `input_age_s` measures source age. A freshly generated status file does not prove every GPS fix is fresh. On source failure the last good feed can remain available.

### 4.5 Raw map-engine buses — `live/vehicles.json`

```bash
curl 'https://maps.reclaim.city/tgsrtc/live/vehicles.json'
```

Observed excerpt (one bus):

```json
{
  "t": 1798474766,
  "poll": 18,
  "cols": ["id", "veh", "lat", "lon", "brg", "spd", "t", "type", "depot", "oprs", "plat", "plon", "pt", "st", "parked"],
  "buses": [
    [
      1071724,
      "TS08Z0247",
      17.67056,
      80.89256,
      73,
      0,
      1798474648,
      "DELUXE",
      "",
      "",
      17.67056,
      80.89256,
      1798474367,
      "I",
      1798463460
    ]
  ]
}
```

**TGSRTC does not use the generic MTC `v` row layout.** Decode by `cols` rather than hardcoding indexes:

```ts
const buses = data.buses.map((row: unknown[]) =>
  Object.fromEntries(data.cols.map((column: string, index: number) => [column, row[index]])),
);
```

`veh` is registration, `lat/lon` location, `brg` bearing, row `t` GPS time, `type` service class. `st`: `M` moving, `T` towing, `I` idle, `S` stopped, `D` no data, `G` no GPS. `parked` is epoch time since remaining within 150 m; the map considers 45 minutes parked off-duty. Other compact fields and `poll` are engine-specific; their units/contracts are not fully specified by the public OpenAPI. Prefer standardized RT fields for portable speed/time parsing.

These raw files and `data/` files are documented as lacking browser CORS headers. Native React Native networking is not governed by browser CORS, but Expo Web is. Prefer REST/RT endpoints for cross-platform reads. CORS is not a guarantee of service availability.

### 4.6 Estimated positions — not advertised for TGSRTC

The generic `/{map}/live/now.json` endpoint is documented for MTC, Bengaluru, Delhi, Mumbai, and Pune. The checked TGSRTC registry explicitly has `live.now: null`. **Do not build a TGSRTC dependency on `/tgsrtc/live/now.json`.** Animate real observations locally if needed, labelling interpolation as estimated rather than new GPS.

## 5. Static timetables, stops, landmarks, and route geometry

All resources in this section: **GET, no request body, no query inputs**. Large data files are better cached/processed outside the mobile render path.

### 5.1 System registry

**Request:** `GET https://maps.reclaim.city/ai/systems.json`

**Response:** JSON registry with `generated`, `site`, `mcp`, `rest`, `openapi`, `gtfs_catalog`, `deep_links`, and `systems`. Select `systems.find(s => s.id === "tgsrtc")`.

Observed TGSRTC entry excerpt:

```json
{
  "id": "tgsrtc",
  "path": "tgsrtc",
  "state": "Telangana",
  "kind": "state",
  "aliases": ["telangana", "tgsrtc", "tsrtc"],
  "planner": true,
  "traffic_city": "hyderabad",
  "engine": "rtc",
  "landmarks": "assets/busmap/places/tgsrtc.json",
  "plan": "tgsrtc/data/plan.json",
  "stops": "tgsrtc/data/stops.json",
  "plan_version": "20261127-7c81ec30",
  "live": { "vehicles": "tgsrtc/live/vehicles.json", "now": null }
}
```

Other fields include feed download metadata, GTFS-RT URLs, map URLs, dashboard, and `bbox`. The registry was generated earlier than the live feed; do not treat its bbox or counts as a complete current statewide GPS boundary.

### 5.2 Static feed catalog

**Request:** `GET https://maps.reclaim.city/gtfs/feeds.json`

**Response:** `{ generated, repository, spec, feeds: [...] }`. Filter `feeds` by `id === "tgsrtc"`.

Observed feed entry excerpt:

```json
{
  "id": "tgsrtc",
  "name": "TGSRTC (Telangana, statewide)",
  "state": "Telangana",
  "download": "https://raw.githubusercontent.com/reclaimchennai/India_GTFS/main/telangana/tgsrtc.zip",
  "mirror": "https://maps.reclaim.city/gtfs/tgsrtc.zip",
  "routes": 7881,
  "stops": 14811,
  "trips": 56977,
  "shapes": 6589,
  "trips_with_shape": 56975,
  "service_start": "20260901",
  "service_end": "20310901",
  "bytes": 25841270,
  "source": { "name": "reclaimchennai/tgsrtc", "url": "https://github.com/reclaimchennai/tgsrtc", "licence": null },
  "files": [
    "agency.txt",
    "calendar.txt",
    "feed_info.txt",
    "routes.txt",
    "shapes.txt",
    "stop_times.txt",
    "stops.txt",
    "trips.txt"
  ]
}
```

The full entry also includes `sha256`, conformance `changes`, `realtime` links, and source notes. Counts are snapshots. A long service window is not a guarantee that actual operations remain unchanged. `licence: null` does not grant unrestricted reuse; consult the source terms.

### 5.3 Download the GTFS timetable

```bash
curl -L -o tgsrtc.zip 'https://maps.reclaim.city/gtfs/tgsrtc.zip'
```

Alternative download is the catalog's GitHub URL above.

**Response:** ZIP archive, not JSON. The catalog lists these root CSV files:

| File             | Key data / purpose                                                       |
| ---------------- | ------------------------------------------------------------------------ |
| `agency.txt`     | Operator information                                                     |
| `routes.txt`     | `route_id`, displayed route names and route type                         |
| `trips.txt`      | `trip_id`, `route_id`, `service_id`, `shape_id`, direction when supplied |
| `stops.txt`      | `stop_id`, `stop_name`, `stop_lat`, `stop_lon`                           |
| `stop_times.txt` | `trip_id`, `stop_id`, `stop_sequence`, arrival/departure times           |
| `calendar.txt`   | Service weekdays and date range                                          |
| `shapes.txt`     | `shape_id`, `shape_pt_lat`, `shape_pt_lon`, `shape_pt_sequence`          |
| `feed_info.txt`  | Feed provenance/version/service information                              |

These are GTFS-standard field descriptions; the ZIP itself was not downloaded during this documentation task. Available filenames and counts above were verified through the catalog. Do not assume unlisted optional GTFS files such as fares or frequencies exist.

#### Drawing a road-following bus route

1. Read a matched bus's `vehicle.trip.tripId` from VehiclePositions.
2. Find that `trip_id` in `trips.txt` from the corresponding feed version.
3. Read its `shape_id`.
4. Select matching rows in `shapes.txt` and sort numerically by `shape_pt_sequence`.
5. Convert each row to `{ latitude: Number(shape_pt_lat), longitude: Number(shape_pt_lon) }`.
6. Supply those points to Expo Maps `polylines[].coordinates`.

A route has multiple trips/variants; a route label alone is not sufficient to pick a unique shape. If the bus is unmatched or a shape is missing, show the location without claiming a confirmed route line. Reclaim says shapes can be source-provided or road-snapped; they are published route geometry, not the vehicle's recorded GPS history.

### 5.4 Packed journey-planner file

**Request:** `GET https://maps.reclaim.city/tgsrtc/data/plan.json`

**Response:** engine-specific packed JSON. Observed top-level fields:

| Field     | Observed representation     |
| --------- | --------------------------- |
| `v`       | `"20261127-7c81ec30"`       |
| `source`  | `"timetable.json 20260901"` |
| `horizon` | `240`                       |
| `window`  | `90`                        |
| `stops`   | Array of stop IDs           |
| `pats`    | Nested packed arrays        |
| `deps`    | Nested numeric arrays       |
| `fp`      | Nested arrays               |

Public OpenAPI does not define the packed tuple semantics. Do not invent an API contract for these fields; use `/transit/v1/plan` unless implementing the map's planner using its corresponding source/version. This file is not an origin/destination endpoint: adding `from`/`to` will not turn it into a server-side planner.

### 5.5 Bulk map stops

**Request:** `GET https://maps.reclaim.city/tgsrtc/data/stops.json`

Observed response excerpt:

```json
{
  "RgqMpbyP": ["Charminar", 17.35843, 78.47392],
  "ZesADyKB": ["Shalibanda Twd  Charminar", 17.35475, 78.47302]
}
```

Dictionary key = stop ID; tuple = `[name, latitude, longitude]`. Useful for bulk local lookups. This is an engine resource, not a paginated nearby search; `/stops` is simpler for UI queries.

### 5.6 Bulk landmarks / place names

**Request:** `GET https://maps.reclaim.city/assets/busmap/places/tgsrtc.json`

Observed response excerpt:

```json
{
  "v": "20261120",
  "source": "OpenStreetMap contributors (ODbL)",
  "places": [["RGIA Terminal 1", 17.23532, 78.42607, "x"]]
}
```

Rows contain name, latitude, longitude, a compact category code, and sometimes an additional pipe-separated aliases string. The public transit OpenAPI does not define category-code semantics. Not every landmark is a bus stop or has timetable services. Preserve source attribution and consult ODbL obligations for reuse.

## 6. Related Hyderabad traffic APIs

These supplement TGSRTC. Base: `https://api.reclaim.city/traffic/v1`. Every request is **GET with no body**. Use path city **`hyderabad`**, not `tgsrtc`.

Police alerts/cameras/hotspots cover the agencies' Hyderabad-area publications. The speeds dataset is explicitly described as **TGSRTC buses, Telangana-wide**. A city label therefore does not mean every dataset has identical geographic coverage.

### Shared geographic parameters

Where listed below:

| Query        | Type   | Meaning                                                    |
| ------------ | ------ | ---------------------------------------------------------- |
| `bbox`       | string | `min_lon,min_lat,max_lon,max_lat`                          |
| `lat`, `lon` | number | Centre point, supplied together                            |
| `radius`     | number | Metres; note this is **not** transit `/buses`'s `radius_m` |

GeoJSON responses generally include `type: "FeatureCollection"`, `city`, `features`, and freshness metadata. Each feature has `geometry` and `properties`. Geometry can be Point, LineString, or GeometryCollection. Do not assume all alerts are points.

`freshness.source_updated` = underlying source time; `fetched` = fetch time; `ok: false` = refresh failure with potentially stale cached data.

### 6.1 Discover traffic cities

**Request:** `GET https://api.reclaim.city/traffic/v1/cities`

**Inputs/body:** none. **Response:** JSON listing cities and supported datasets. The OpenAPI does not specify the detailed envelope; this response was not sampled. Use the returned city IDs; `hyderabad` is documented and verified by the calls below.

### 6.2 City summary

**Request:** `GET https://api.reclaim.city/traffic/v1/hyderabad`

**Inputs/body:** none beyond the city path. **Response:** city metadata, datasets, counts, URLs, and freshness. The transit `alerts?system=tgsrtc&kind=summary` response in section 3.7 provides a verified summary excerpt; the direct summary URL is documented by the traffic spec.

### 6.3 Nearby traffic in one call

```bash
curl 'https://api.reclaim.city/traffic/v1/near?city=hyderabad&lat=17.4484&lon=78.4969&radius=50'
```

**Queries:** `lat` and `lon` required; optional `city`; `radius` 10–5000 m, documented default 500. City can be inferred, but use `city=hyderabad` explicitly for this dataset.

**Response:** `{ city, lat, lon, radius_m, alerts, hotspots, speeds, cameras, ... }`; available arrays contain nearby GeoJSON features, often with `properties.distance_m`. The sampled JBS response had empty alerts/hotspots and multiple speed segments; feature geometry can be large even for a small radius. Documentation also describes `city_median_kmph_now`. Treat optional fields defensively rather than assuming every source is present.

### 6.4 Active/upcoming traffic alerts

```bash
curl 'https://api.reclaim.city/traffic/v1/hyderabad/alerts?type=diversion,closure&limit=20'
```

**Queries:** `state` (`active` default, `upcoming`, `all`), `type` comma-separated, `agency` substring, `route` number, `bbox`, `lat`, `lon`, `radius` (documented default 1000), `limit` (1–1000, default 500).

Types include congestion, breakdown, accident, diversion, closure, works, waterlogging, tree_fall, event, u_turn_change, and other. New types may appear.

**Response:** GeoJSON FeatureCollection with `state`, `count`, `freshness`, `features`. Observed **feature-properties excerpt** from a separate `?limit=1` query:

```json
{
  "id": "hydtp_x:2137582376347951411",
  "city": "hyderabad",
  "agency": "Hyderabad Traffic Police",
  "type": "accident",
  "kind": "unplanned",
  "severity": 0.65,
  "status": "active",
  "place": "Basheerbagh",
  "direction": "Basheerbagh -> Café Bahar",
  "start": 1798474327,
  "end": 1798477927,
  "source_url": "https://x.com/HYDTP/status/2137582376347951411"
}
```

Additional fields include original `text`, affected `route_ids`, `stop_ids`, `tags`, `vehicles`, sometimes `image_text`. `severity` is 0–1. `kind` can be unplanned, scheduled, network_change, or standing. End times may be estimated. This is not a guarantee of current road closure status.

### 6.5 Alert history

```bash
curl 'https://api.reclaim.city/traffic/v1/hyderabad/alerts/history?since=2026-12-01&limit=1&offset=0'
```

**Queries:** `since`, `until` (Unix seconds or `YYYY-MM-DD`; until-date includes that day in IST); `type`, `agency`, `route`, `bbox`, `lat`, `lon`, `radius`; `offset`; `limit` up to 5000, default 500. The history spec does not expose the active endpoint's `state` parameter.

**Response:** FeatureCollection with alert features as above and pagination. Observed metadata excerpt from `?limit=1` without a date filter:

```json
{
  "type": "FeatureCollection",
  "city": "hyderabad",
  "total": 5204,
  "offset": 0,
  "count": 1,
  "next_offset": 1
}
```

Follow `next_offset` according to the returned response; do not hardcode page counts. Hyderabad/Cyberabad history is documented since 2020, Malkajgiri since 2021 with sparse early coverage.

### 6.6 Road-segment bus speeds

```bash
curl 'https://api.reclaim.city/traffic/v1/hyderabad/speeds?sort=congested&min_buses=3&limit=20'
```

| Query                          | Meaning                                                          |
| ------------------------------ | ---------------------------------------------------------------- |
| `when`                         | `now` default (last hour) or `typical`                           |
| `hour`                         | 0–23 IST, typical hour; default current hour                     |
| `sort`                         | `slowest` or `congested`                                         |
| `min_kmph`, `max_kmph`         | Speed range                                                      |
| `min_buses`                    | Minimum observed buses in last hour                              |
| `profile`                      | `1` adds `typical_kmph_by_hour`, 24 values, nullable             |
| `bbox`, `lat`, `lon`, `radius` | Geographic filter; documented radius default 500, maximum 5000 m |
| `limit`                        | Documented default 5000; filter to avoid large responses         |

Observed **feature excerpt** from `?limit=1`:

```json
{
  "type": "Feature",
  "geometry": {
    "type": "LineString",
    "coordinates": [
      [78.50196, 16.98663],
      [78.50164, 16.98453],
      [78.50189, 16.98357],
      [78.51345, 16.95777],
      [78.51434, 16.95657]
    ]
  },
  "properties": {
    "id": "hyderabad:MBkeYmMB|YvvDOaQi",
    "from_stop": "Kadthal Twd Kalwakurthy",
    "to_stop": "Maisigandi Twd Kalwakurthy",
    "length_m": 3631,
    "speed_kmph_now": 49,
    "buses_last_hour": 4,
    "speed_kmph_typical": 49,
    "typical_hour": 21,
    "free_flow_kmph": 49,
    "congestion": 0,
    "congestion_basis": "now"
  }
}
```

Envelope includes `when`, `hour`, `window_days` (7 in sample), `now_window_min` (60), count and freshness. Speeds are medians including stops/signals, not car speeds or individual vehicle speeds. Congestion is based on `1 - speed / free_flow`; free-flow is derived from hourly medians where enough observations exist.

### 6.7 Fleet-wide speed summary

**Request:** `GET https://api.reclaim.city/traffic/v1/hyderabad/speeds/city`

**Queries/body:** none. Observed excerpt:

```json
{
  "city": "hyderabad",
  "fleet": "TGSRTC buses (Telangana-wide)",
  "median_kmph_now": 21,
  "now_window_min": 60,
  "median_kmph_by_hour": [
    35, 43, 47, 43, 35, 29, 27, 25, 23, 21, 21, 21, 21, 21, 23, 21, 21, 19, 17, 17, 19, 21, 21, 29
  ],
  "window_days": 7,
  "slowest_hour": 18,
  "fastest_hour": 2
}
```

Includes freshness in the full response. Array index is IST hour.

### 6.8 Official congestion hotspots

**Request:** `GET https://api.reclaim.city/traffic/v1/hyderabad/hotspots`

**Query:** `bbox` optional. The generic API also exposes `day`, `hour`, `min_pct`, and `profile=1`, but these are documented for **Bengaluru hourly measurements**, not Hyderabad's listed hotspots.

Observed feature excerpt:

```json
{
  "type": "Feature",
  "geometry": { "type": "Point", "coordinates": [78.4142, 17.42761] },
  "properties": {
    "id": "htp:0",
    "city": "hyderabad",
    "name": "Jubilee Hills Checkpost",
    "agency": "Hyderabad Traffic Police",
    "kind": "listed",
    "note": "listed by the police as a major congested area; no hourly data"
  }
}
```

Envelope: FeatureCollection, `count` (21 in sample), `hour_of_week: null`, `meta`, freshness, features. A listed hotspot is not proof that it is congested at this moment.

### 6.9 Traffic camera locations

```bash
curl 'https://api.reclaim.city/traffic/v1/hyderabad/cameras?limit=1'
```

**Queries:** `agency` substring, `q` camera-name substring, `approximate=0` to exclude approximate placement, `bbox`, `lat`, `lon`, `radius` (default 1000 m), `limit` (up to 5000, default 1000).

Observed feature-properties excerpt:

```json
{
  "id": "hyderabad:kims-sunshine-begumpet-pnt",
  "city": "hyderabad",
  "name": "KIMS SUNSHINE BEGUMPET (PNT)",
  "agency": "Malkajgiri Traffic Police",
  "approximate": false,
  "place": "P&T Jn",
  "alerts_seen": 129,
  "first_seen": 1753861260,
  "last_seen": 1798112340,
  "last_post": "https://x.com/MKJTRAFFIC/status/2136064090820808732"
}
```

Feature geometry was Point `[78.4708,17.44426]`; properties also include `views`. Response includes FeatureCollection metadata and freshness. **This is a camera-location catalog derived from posted stills, not a live video-stream API.**

### 6.10 Traffic service health

**Request:** `GET https://api.reclaim.city/traffic/v1/health`

**Inputs/body:** none. **Response:** JSON cache state per source, according to the OpenAPI summary. Detailed fields are not specified there and were not sampled in this task. For TGSRTC GPS health use the explicitly documented `rt/status.json` instead.

## 7. MCP and map links

### 7.1 MCP for AI clients

Reclaim publishes `https://api.reclaim.city/transit/mcp`; the transit guide also advertises the general alias `https://api.reclaim.city/mcp`. Streamable HTTP, read-only, no API key. Use an MCP client for initialization, protocol negotiation and response handling; this is not a substitute REST URL to call with ordinary Axios query params.

| MCP tool       | REST equivalent | Key arguments                           |
| -------------- | --------------- | --------------------------------------- |
| `list_systems` | `/systems`      | `query`, `lat`, `lon`                   |
| `find_stop`    | `/stops`        | `system`, `q` or `lat/lon`, `limit`     |
| `departures`   | `/departures`   | `system`, `stop`, `time`, filters       |
| `plan_trip`    | `/plan`         | `system`, `from`, `to`, `time`          |
| `route_info`   | `/route`        | `system`, `route`, `stop`               |
| `bus_live`     | `/buses`        | `system`, `bus` or `route` or `lat/lon` |
| `alerts`       | `/alerts`       | `system` or `city`, `kind`              |

Illustrative JSON-RPC request body for `POST` to the MCP endpoint **after client initialization**:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "bus_live",
    "arguments": { "system": "tgsrtc", "lat": 17.97389, "lon": 79.60673, "limit": 5 }
  }
}
```

Response is an MCP JSON-RPC tool result (content and possibly structured content), not necessarily the bare REST object. Discover the exact input schema with `tools/list`; MCP requests were not executed here. Use the REST interfaces for the mobile app unless an MCP client is specifically needed.

### 7.2 Human-facing map links (HTML, not JSON APIs)

| Purpose         | URL pattern                                                                 |
| --------------- | --------------------------------------------------------------------------- |
| Map             | `https://maps.reclaim.city/tgsrtc/`                                         |
| Selected stop   | `https://maps.reclaim.city/tgsrtc/?stop=<lat>,<lon>` or a supported stop ID |
| Selected bus    | `https://maps.reclaim.city/tgsrtc/?bus=<registration>`                      |
| Share bus       | `https://maps.reclaim.city/tgsrtc/b/<registration>`                         |
| Journey         | `https://maps.reclaim.city/tgsrtc/?plan=<URL-encoded journey words>`        |
| Fleet dashboard | `https://maps.reclaim.city/tgsrtc/db/`                                      |

The generic guides also list route/stop short links (`r/...`, `s/...`) and `?route=<map route id>`. TGSRTC's registry has `links.route: null`, while its guide lists generic route links; prefer links returned by the API/map share button rather than constructing a route URL from a display number. No stable dashboard JSON API was established by the public specs reviewed here.

## 8. Errors, freshness, and integration pitfalls

### Error handling

Transit REST documents:

| HTTP status | Meaning                           | App behaviour                            |
| ----------- | --------------------------------- | ---------------------------------------- |
| 200         | Success, possibly an empty result | Show returned items or an empty state    |
| 400         | Missing/invalid parameter         | Correct input; expose useful error text  |
| 429         | Rate limit                        | Back off; honour Retry-After if supplied |
| 503         | Source unavailable                | Show error/stale state and retry later   |

Documented error envelope, with illustrative message:

```json
{ "error": "Description of the invalid parameter or unavailable source" }
```

Network failures, non-JSON proxy errors and other HTTP statuses are still possible. Traffic OpenAPI only lists success responses; do not assume its errors always share the transit envelope.

### Rate limits and refresh

- Transit REST: **120 requests/minute per IP address**; answers cached approximately 15 seconds, systems approximately 10 minutes.
- GTFS-RT: generated as new source data arrives, roughly every 10–15 seconds; documented HTTP cache max-age 10 seconds. Polling faster than 10–15 seconds gains little.
- Moving TGSRTC buses commonly update their own GPS about once a minute. A feed refresh is not a new fix for every bus.
- GTFS-RT drops observations older than 45 minutes; observations older than 15 minutes lose trip association/updates. An app may impose a stricter freshness threshold, but label it as an app policy.
- Traffic answers: documented cache around 30 seconds, 5 minutes for places/history. Poll according to source freshness, not UI animation frame rate.
- Poll only while the relevant screen/app is active; avoid overlapping requests and discard older responses that arrive after newer ones.

### Important app-specific lessons

1. Use `response.data.buses`, not the entire REST envelope, if Redux state is typed as `Bus[]`.
2. Avoid `any`: REST `distance_m` is not `distance`, and `id`, service, route, AC/electric metadata may be absent.
3. Validate numeric latitude/longitude before creating map markers. Missing coordinates are not zero coordinates.
4. `fix_age_s` is the bus freshness indicator. Do not show old data as live just because HTTP succeeded.
5. Nearby-stop and journey results can be empty around Warangal/Narsampet while statewide GPS still shows buses there.
6. The public API has no documented dedicated **corridor buses** endpoint. To inspect Warangal–Narsampet geographically, fetch statewide GPS and filter locally. A 5 km band around a straight line is an app heuristic, not a confirmed bus route or road corridor.
7. Heading suggests movement direction, not route destination. Stationary vehicles do not have a useful current travel direction.
8. Match nested vehicle IDs to metadata; distinguish vehicle IDs, plates, display route numbers, GTFS route IDs, trip IDs, and stop IDs.
9. Keep published map links and provenance; credit **reclaim.city** with a link to the TGSRTC map as requested by its guide.
10. These are unofficial feeds assembled from public operator sources. Check each source's terms; no uniform licence should be inferred from free access.

## 9. Sources and verification scope

Primary sources fetched during this task:

- [Reclaim API documentation](https://api.reclaim.city/)
- [Transit OpenAPI](https://api.reclaim.city/transit/v1/openapi.json)
- [Traffic OpenAPI](https://api.reclaim.city/traffic/v1/openapi.json)
- [TGSRTC-specific guide](https://maps.reclaim.city/tgsrtc/llms.txt)
- [System registry](https://maps.reclaim.city/ai/systems.json)
- [GTFS feed catalog](https://maps.reclaim.city/gtfs/feeds.json)
- [GTFS Schedule reference](https://gtfs.org/documentation/schedule/reference/) and [GTFS-Realtime reference](https://gtfs.org/documentation/realtime/reference/) are linked by the catalog for format definitions.

Live JSON samples were fetched for all seven transit REST endpoints, both RT JSON feeds, RT metadata/status, raw vehicles, packed planner, bulk stops/landmarks, and traffic alerts/history/speeds/city-speeds/hotspots/cameras/near. Discovery and health traffic endpoints, direct traffic city summary, binary feeds, GTFS ZIP, map UI links and MCP are documented from published sources rather than independently exercised. Alternate filter combinations are examples, not claims that every combination was tested.

Scope: publicly documented TGSRTC transit APIs and advertised data resources, plus related Hyderabad traffic APIs. This is not a claim to enumerate every private/internal request made by the website. Hyderabad Metro alert feeds are a different operator/dataset, not TGSRTC bus alerts. Unrelated Reclaim datasets (Tamil Nadu geo, retail prices, tenders, etc.) are intentionally outside this reference.
