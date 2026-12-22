# What's that plane?!

This repository is an extended fork of [8bither0/whats-that-plane](https://github.com/8bither0/whats-that-plane), the original Home Assistant integration for tracking aircraft passing through a cone of view from any given location.

Full credit goes to [@8bither0](https://github.com/8bither0) for the original project, idea, and integration foundation. This fork builds on that work and focuses on exposing richer flight data, improved dashboard rendering options, and more reusable examples for Home Assistant.

## Why this fork exists

The upstream project already solved the core problem really well: tracking aircraft inside a directional field of view rather than only within a simple radius around a point.

This fork keeps that core approach, but extends the data exposed to Home Assistant and adds more reusable dashboard patterns around it. The aim is not to replace the original project, but to build on it for users who want more detailed flight information and richer card layouts.

## What this fork adds

Compared with the upstream project, this fork expands the integration with:

- richer flight metadata such as `flight_number`, `status_live`, `status_icon`, `aircraft_icao`, and `aircraft_category`
- additional airline and aircraft details including airline codes and airline logo links
- heading helpers such as `heading_compass`
- improved origin and destination metadata including flag-ready country codes
- historic flight attributes such as `last_seen_timestamp` and `last_seen_time_formatted`
- reusable Home Assistant dashboard patterns using Decluttering Card
- more advanced Lovelace examples for live flights, recent flights, and map-based views

## Example screenshots

### Mobile flight list view

A compact mobile dashboard example showing a currently tracked flight with route, progress, departure and arrival timing, altitude, speed, aircraft details, and quick outbound links.

<img width="506" height="944" alt="Mobile Home Assistant dashboard showing a live flight card with route, timing, speed, altitude, and aircraft details" src="CurrrentTrackedFlight.png" />

### Last x Flights Overheard

A long-form mobile view showing the past x flights overhead in a list, demonstrating how the reusable dashboard layout works well for browsing several flights and recent history on smaller screens.

<img width="483" height="1890" alt="Mobile dashboard with multiple stacked flight cards for live and recent aircraft tracking" src="LastFlightsOverhead.png" />

### My Dashboard

Here is how I use the flight cards in my Dashboard.

<img width="1583" height="996" alt="Desktop Home Assistant dashboard with flight summary cards and an aircraft map visualisation" src="DashboardExample.png" />


## Installation

### HACS via link (Recommended)
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=LeonArmston&repository=whats-that-plane-leon&category=integration)

1. Click the button above to open the integration in Home Assistant Community Store in Home Assistant.
2. Click `Add`.
3. Click the `Download` button in the bottom right corner.
4. Restart Home Assistant.
5. Now go to your Home Assistant settings and click on `Devices & services`.
6. Click the `Add Integration` button in the bottom right corner and search for `What's that plane?!`.
7. Select `What's that plane?!` and move onto the [Configuration](#configuration) section.

### HACS via custom repositories

1. Go to the Home Assistant Community Store in Home Assistant.
2. Click on the kebab icon in the top right corner and choose `Custom repositories`.
3. In the `Repository` field, enter `https://github.com/LeonArmston/whats-that-plane-leon` and select `Integration` as the `Type`.
4. Click `Add` then close `Custom repositories`.
5. If you now search HACS for `What's that plane?!` you should see the integration in the repository list. Click on the `What's that plane?!` integration.
6. Click the `Download` button in the bottom right corner.
7. Restart Home Assistant.
8. Now go to your Home Assistant settings and click on `Devices & services`.
9. Click the `Add Integration` button in the bottom right corner and search for `What's that plane?!`.
10. Select `What's that plane?!` and move onto the [Configuration](#configuration) section.

### Manual

1. Clone this repository to your local machine.
2. Copy the `custom_components/whats_that_plane` directory to the `custom_components` directory in your Home Assistant file system.
3. Restart Home Assistant.
4. Now go to your Home Assistant settings and click on `Devices & services`.
5. Click the `Add Integration` button in the bottom right corner and search for `What's that plane?!`.
6. Select `What's that plane?!` and move onto the [Configuration](#configuration) section.

## Configuration

To initially configure the integration, define the information below. This can be reconfigured via configuration entry options after initial setup:

| Option                              | Required | Example value                     | Description |
| :-------------------                | :------: | :-----------:                     | :---------- |
| `location_name`                     | ❌       | `Home`                            | A friendly name for your defined coordinates. This will be appended to the integration entry in the format `What's that plane?!: [location_name]`. |
| `latitude`                          | ✅       | `51.5285262`                      | The latitude of your viewing location. This will default to the coordinates defined in your [homeassistant.local](https://my.home-assistant.io/redirect/config_location/) settings. |
| `longitude`                         | ✅       | `-0.2663999`                      | The longitude of your viewing location. This will default to the coordinates defined in your [homeassistant.local](https://my.home-assistant.io/redirect/config_location/) settings. |
| `radius_km`                         | ✅       | `5`                               | The radius distance boundary from your current location. e.g. `5` = 5km |
| `facing_direction`                  | ✅       | `0`                               | The degree bearing of the viewing direction. e.g. `0` = North, `90` = East, `180` = South, `270` = West. |
| `fov_cone`                          | ✅       | `90`                              | The number of degrees the field of view cone should be. |
| `update_interval`                   | ✅       | `10`                              | The number of seconds between each poll for flight information (minimum 10; invalid values fall back to 60). |
| `carto_api_key`                     | ❌       | `YOUR_CARTO_KEY`                  | Required for map card tiles, but may be left empty during integration setup. Surrounding whitespace is trimmed. |
| `use_planespotters_photos`          | ❌       | `false`                           | Fetch alternative aircraft photos from Planespotters.net in the background. Disabled by default; photo credit and a link to the photo page must be displayed. |
| `filter_flight_altitude_ft_minimum` | ❌       | `0`                               | The minimum flight altitude in feet for flights to be recorded. |
| `filter_flight_altitude_ft_maximum` | ❌       | `60000`                           | The maximum flight altitude in feet for flights to be recorded. |
| `hold_flight_data_seconds`          | ❌       | `0`                               | The total number of seconds to keep a flight's data after it leaves your field of view. This can act as a grace period if a flight temporarily drops in and out of the cone. |
| `historic_flights_max_count`        | ❌       | `0`                               | The total number of past flights to store in history. Can be used to show x number of flights that have recently passed overhead. |
| `distance_units`                    | ❌       | `metric (kilometres (km))`        | The unit of measurement to record flight distance in. |
| `altitude_units`                    | ❌       | `imperial (feet (ft))`            | The unit of measurement to record flight altitude in. |
| `speed_units`                       | ❌       | `imperial (miles per hour (mph))` | The unit of measurement to record flight speed in. |

Set `carto_api_key` during initial setup or under **Settings → Devices & services → What's that plane?! → Configure** (the integration Options dialog). CARTO raster basemaps require an API key; register for a free key at [CARTO Basemaps](https://carto.com/basemaps/apikey/). The map card automatically uses it in preference to the Lovelace card's `carto_api_key`, which is used only when no integration key is set. Without a key, the card shows a key-required message and does not request map tiles; planes and paths remain available.

The key is exposed in sensor attributes and browser tile requests, so it is visible to Home Assistant clients. Use CARTO's key restrictions where appropriate and do not share your key.

> 💡 **TIP**: To make the initial configuration process easier, you can use the map card to easily visualise your FOV cone settings while you adjust the initial settings. See [Visualising recorded flights on a map card](#visualising-recorded-flights-on-a-map-card).

After configuring the integration, a new sensor named `sensor.visible_flights` will be created. This updates at the frequency defined by `update_interval` and exposes both live and historic flight data.

Flight details are cached for five minutes while live position data continues updating each poll. If a detail request receives HTTP 429, retries for that flight are delayed for three minutes to reduce FlightRadar24 rate limiting.

The flight-list feed uses one request per poll, including when no aircraft are nearby. If the feed is rate-limited, unverified live flights move to history and polling continues at the configured interval.

The map keeps its last display when sensor data is temporarily unavailable and resumes updating when it returns. The integration versions its registered map resource automatically when the card changes.

Enable **Use Planespotters aircraft photos** during setup or in the integration's Configure dialog to fetch optional photos by aircraft ICAO hex. Requests run in the background without delaying flight polling. Photos are cached in memory for 24 hours, no-photo results for six hours, and failures for three minutes; caches reset on reload or restart. Photo requests are serialized and spaced, and a Planespotters 429 pauses only photo lookups, respecting longer `Retry-After` values.

The existing FlightRadar24 image attributes remain unchanged. Updated dashboard examples below prefer `planespotters_photo_link` when available and otherwise use FlightRadar24 images. Existing custom cards need to use the new attribute and display `planespotters_photographer` with a link to `planespotters_photo_page`; enabling the option alone does not change an existing card. Background results also enrich retained historic flights without making them live again.

Airline logos are checked automatically in the background. `airline_logo_link` remains null until an image is verified, and stays null for missing, corrupt, tiny, or fully transparent images. Valid logos are cached in memory for 24 hours, missing logos for seven days, and transient failures for 15 minutes. Cards should render a logo only when `airline_logo_link` is present; logo checks do not delay live polling or require the Planespotters option.

## Sensor data model

The sensor exposes three top-level attributes:

- `config`: your active integration configuration used to calculate visibility and unit conversions
- `flights`: a list of currently visible flights
- `historic_flights`: a list of recently visible flights when `historic_flights_max_count` is enabled

### `config` attributes

| Attribute | Description |
| :-- | :-- |
| `latitude` | Viewing location latitude. |
| `longitude` | Viewing location longitude. |
| `radius_km` | Search radius from the viewing location. |
| `facing_direction` | Bearing used as the centre of the field-of-view cone. |
| `fov_cone` | Width of the field-of-view cone in degrees. |
| `carto_api_key` | CARTO Basemaps API key used by the map card, or an empty string when unset. |
| `use_planespotters_photos` | Whether optional background Planespotters photo lookups are enabled. |
| `distance_units` | Selected distance unit label used by the integration. |
| `altitude_units` | Selected altitude unit label used by the integration. |
| `speed_units` | Selected speed unit label used by the integration. |

### Flight object attributes

Every entry in `flights` and `historic_flights` can expose the following fields, depending on what FlightRadar24 returns for that aircraft.

#### Identity and status

| Attribute | Description |
| :-- | :-- |
| `callsign` | Flight callsign. |
| `flight_id` | FlightRadar24 flight identifier. |
| `flight_number` | Published flight number. |
| `flightradar_link` | Direct link to the flight on FlightRadar24. |
| `status_live` | Whether the flight is currently marked as live by FlightRadar24. |
| `status_icon` | Status icon value returned by FlightRadar24. |

#### Airline and aircraft

| Attribute | Description |
| :-- | :-- |
| `airline_name` | Airline name. |
| `airline_iata` | Airline IATA code. |
| `airline_icao` | Airline ICAO code. |
| `airline_logo_link` | Verified FlightRadar24 airline logo URL, or null while unchecked, missing, invalid, or temporarily unavailable. |
| `aircraft_model` | Aircraft model name. |
| `aircraft_type` | Aircraft type code. |
| `aircraft_category` | Derived aircraft category, currently `Helicopter` or `Airplane`, based on callsign, model, and type code matching. |
| `aircraft_icao` | Aircraft ICAO hex code. |
| `aircraft_registration` | Aircraft registration. |
| `large_aircraft_image_link` | Large aircraft image URL. |
| `medium_aircraft_image_link` | Medium aircraft image URL. |
| `small_aircraft_image_link` | Small aircraft image URL. |
| `thumbnail_aircraft_image_link` | Thumbnail aircraft image URL. |
| `planespotters_photo_link` | Alternative aircraft photo URL, or null when disabled, unavailable, or still loading. |
| `planespotters_photographer` | Photographer credit to display whenever the Planespotters photo is shown. |
| `planespotters_photo_page` | Original Planespotters photo page to link from the image and credit. |

#### Position, motion, and route progress

| Attribute | Description |
| :-- | :-- |
| `latitude` | Current aircraft latitude. |
| `longitude` | Current aircraft longitude. |
| `altitude` | Current aircraft altitude in the selected units. |
| `ground_speed` | Current ground speed in the selected units. |
| `ground_speed_kts` | Current ground speed in knots. |
| `heading` | Current heading in degrees. |
| `heading_compass` | Cardinal or intercardinal heading derived from `heading`. |
| `total_distance` | Total route distance in the selected distance units. |
| `distance_traveled` | Distance already traveled in the selected distance units. |
| `progress_percent` | Percent of route completed. |
| `total_flight_time_formatted` | Calculated total flight time as a formatted string. |
| `trail` | Recorded flight trail points used by the map card. |

#### Origin and destination

| Attribute | Description |
| :-- | :-- |
| `origin_city` | Origin city. |
| `origin_country` | Origin country name. |
| `origin_country_code` | Origin country code from FlightRadar24. |
| `origin_country_code_flagsapi` | Origin country code normalised for flag/image usage. |
| `origin_country_code_long` | Origin country long code. |
| `origin_flag_emoji` | Emoji flag derived from the origin country code. |
| `origin_airport_name` | Origin airport name. |
| `origin_airport_code` | Origin airport IATA code. |
| `origin_latitude` | Origin airport latitude. |
| `origin_longitude` | Origin airport longitude. |
| `destination_city` | Destination city. |
| `destination_country` | Destination country name. |
| `destination_country_code` | Destination country code from FlightRadar24. |
| `destination_country_code_flagsapi` | Destination country code normalised for flag/image usage. |
| `destination_country_code_long` | Destination country long code. |
| `destination_flag_emoji` | Emoji flag derived from the destination country code. |
| `destination_airport_name` | Destination airport name. |
| `destination_airport_code` | Destination airport IATA code. |
| `destination_latitude` | Destination airport latitude. |
| `destination_longitude` | Destination airport longitude. |

#### Schedule and delay data

| Attribute | Description |
| :-- | :-- |
| `scheduled_departure_time_local` | Scheduled departure time converted to the origin timezone. |
| `estimated_departure_time_local` | Estimated departure time converted to the origin timezone. |
| `real_departure_time_local` | Actual departure time converted to the origin timezone. |
| `estimated_departure_delay_mins` | Estimated departure delay in minutes. |
| `departure_delay_mins` | Actual departure delay in minutes. |
| `scheduled_arrival_time_local` | Scheduled arrival time converted to the destination timezone. |
| `estimated_arrival_time_local` | Estimated arrival time converted to the destination timezone. |
| `real_arrival_time_local` | Actual arrival time converted to the destination timezone. |
| `estimated_arrival_delay_mins` | Estimated arrival delay in minutes. |
| `arrival_delay_mins` | Actual arrival delay in minutes. |

#### Historic flight fields

| Attribute | Description |
| :-- | :-- |
| `last_seen_timestamp` | Timestamp for when the aircraft was last seen in your FOV. |
| `last_seen_time_formatted` | Human-readable relative last-seen string such as `5m ago`. |

## Building dashboard cards with Decluttering Card

The recommended approach for this fork is to define a reusable Decluttering Card template and then instantiate it with variables for live flights and historic flights.

This gives you a single card definition that can be reused for:

- currently visible flights
- historic flights
- different sensor entities
- different card titles
- different empty-state messages

It also makes it easier to take advantage of the richer fields exposed by this fork, including:

- `flight_number`
- `status_icon`
- `heading_compass`
- `airline_logo_link`
- `aircraft_icao`
- `aircraft_category`
- `last_seen_time_formatted`
- `origin_country_code_flagsapi`
- `destination_country_code_flagsapi`
- `trail`

### Requirements

- [Decluttering Card](https://github.com/custom-cards/decluttering-card)
- [card-mod](https://github.com/thomasloven/lovelace-card-mod)

### Notes

- The blocked-flight check uses `Blocked` with a capital `B` because that is how the integration exposes blocked callsigns.
- Vertical trend calculation relies on timestamped trail data being present.
- Airline logos and some external links depend on third-party services and may not always resolve for every flight.

### 1) Define the reusable template

```
decluttering_templates:
  flight_list_card:
    default:
      - sensor_entity: sensor.visible_flights
      - flights_attribute: flights
      - card_title: "Flights"
      - empty_message: "No flights."
    card:
      type: markdown
      title: "[[card_title]]"
      content: >
        {% set config = state_attr('[[sensor_entity]]', 'config') %}
        {% set altitude_unit = config['altitude_units'].split('(')[-1] | replace(')', '') %}
        {% set speed_unit = config['speed_units'].split('(')[-1] | replace(')', '') %}
        {% set distance_unit = config['distance_units'].split('(')[-1] | replace(')', '') %}

        {% set raw_flight_list = state_attr('[[sensor_entity]]', '[[flights_attribute]]') | default([], true) %}
        {% set flight_list = raw_flight_list | unique(attribute='flight_id') | list %}
        {% if flight_list and flight_list | count > 0 %}
        {% for flight in flight_list %}

        {% set icon = '🚁' if flight.aircraft_category == 'Helicopter' else '✈️' %}

        {% set trail = flight.trail | default([]) %}
        {% set vtrend_icon = '➡️' %}
        {% set vtrend_label = 'Level' %}
        {% set vtrend_rate = 0 %}
        {% if trail | count > 1 %}
          {% set ref_idx = [5, (trail | count - 1)] | min %}
          {% set alt_now = trail[0].alt | default(flight.altitude, true) %}
          {% set alt_prev = trail[ref_idx].alt %}
          {% set dt_sec = trail[0].ts - trail[ref_idx].ts %}
          {% if dt_sec > 0 %}
            {% set vtrend_rate = (((alt_now - alt_prev) / dt_sec) * 60) | round(0) %}
          {% endif %}
          {% if vtrend_rate > 200 %}
            {% set vtrend_icon = '⬆️' %}
            {% set vtrend_label = 'Climbing' %}
          {% elif vtrend_rate < -200 %}
            {% set vtrend_icon = '⬇️' %}
            {% set vtrend_label = 'Descending' %}
          {% endif %}
        {% endif %}

        {% set status_dot = {'green': '🟢', 'yellow': '🟡', 'red': '🔴'}.get(flight.status_icon, '⚪') %}

        {% if flight.callsign == 'blocked' %} {{ status_dot }} 🚫 {{icon}}[**{{
        flight.callsign }}**]({{ flight.flightradar_link }}) {% if
        flight.aircraft_model %} **{{ flight.aircraft_model }}** *({{
        flight.aircraft_type }})* | **Registration:** {% if
        flight.aircraft_registration %}[{{ flight.aircraft_registration }}](https://www.flightradar24.com/data/aircraft/{{ flight.aircraft_registration | lower }}){% else %}{{
        flight.aircraft_registration }}{% endif %}
          📈 **Altitude:** {{ flight.altitude | default(0, true) | round(0) }} {{ altitude_unit }} {{ vtrend_icon }} | **Speed:** {{ flight.ground_speed_kts | default(0, true) }} kts ({{ (flight.ground_speed | default(0, true)) | round(0) }} {{ speed_unit }})  | **Heading:** {{flight.heading_compass}}{% endif %} {%- set image = (flight.planespotters_photo_link | default(none)) or flight.large_aircraft_image_link or flight.medium_aircraft_image_link or flight.small_aircraft_image_link or flight.thumbnail_aircraft_image_link %} {% if image %}
          {% if flight.planespotters_photo_link | default(none) %}
          <a href="{{ flight.planespotters_photo_page | e }}"><img src="{{ image | e }}" alt="Aircraft photo"></a>
          Photo by <a href="{{ flight.planespotters_photo_page | e }}">{{ flight.planespotters_photographer | e }}</a> / Planespotters.net
          {% else %}
          ![]({{ image }})
          {% endif %}
        {% endif %}
        {% if flight.airline_logo_link %}
          <img src="{{ flight.airline_logo_link | e }}" alt="{{ flight.airline_name }} logo" style="display:none; background:#fff; border:1px solid rgba(0,0,0,.08); border-radius:6px; padding:2px; max-width:180px; height:auto;" onload="if(this.naturalWidth>8 &amp;&amp; this.naturalHeight>8){this.style.display='inline-block'}else{this.style.display='none'}" onerror="this.style.display='none'">
        {% endif %}

        {% elif flight.callsign %} {{ status_dot }} {{icon}} **{{ flight.airline_name }}
        [**{{ flight.flight_number }}**]({{ flight.flightradar_link }})
        (**{{ flight.origin_airport_code }} → {{
        flight.destination_airport_code }}**)** {% if
        flight.last_seen_time_formatted %} | *{{
        flight.last_seen_time_formatted }}* {% endif %}


        {% if flight.total_distance and flight.total_distance > 0 %}
          {%- set bar_width = 20 -%}
          {%- set plane_pos = max(1, (bar_width * flight.progress_percent / 100) | round | int) -%}
          <img src="https://flagsapi.com/{{ flight.origin_country_code_flagsapi }}/shiny/16.png" title="{{ flight.origin_country }}"/>**{{ flight.origin_airport_code }}** `{{ '─' * (plane_pos - 1) }}{{icon}}{{ '─' * (bar_width - plane_pos) }}`<img src="https://flagsapi.com/{{ flight.destination_country_code_flagsapi }}/shiny/16.png" title='{{ flight.destination_country }}'/>**{{ flight.destination_airport_code }}**
          📏 **Distance:** *{{ flight.distance_traveled }} of {{ flight.total_distance }} {{ distance_unit }} ({{ flight.progress_percent }}%)*
        {% endif %}
          📈 **Altitude:** {{ flight.altitude | default(0, true) | round(0) }} {{ altitude_unit }} {{ vtrend_icon }}{% if vtrend_rate != 0 %} *{{ vtrend_label }} {{ vtrend_rate | abs }} ft/min*{% endif %} | **Speed:** {{ flight.ground_speed_kts | default(0, true) }} kts ({{ (flight.ground_speed | default(0, true)) | round(0) }} {{ speed_unit }}) | **Heading:** {{flight.heading_compass}}
          {% if flight.total_flight_time_formatted %}
          🕑 **Total Flight Time:** {{ flight.total_flight_time_formatted }}

        {% endif %}


        {% if flight.origin_city or flight.origin_country or
        flight.destination_city or flight.destination_country or
        flight.origin_airport_name or flight.destination_airport_name %}
          🌍 {{ flight.origin_city }}, _**{{ flight.origin_country }}**_ → {{ flight.destination_city }}, _**{{ flight.destination_country }}**_
          🛂 <a href="https://google.co.uk/maps?q={{ flight.origin_latitude}},{{flight.origin_longitude}}" title="{{flight.origin_airport_name}}">{{ flight.origin_airport_name | replace('Airport', '') | trim }}</a> → <a href="https://google.co.uk/maps?q={{ flight.destination_latitude}},{{flight.destination_longitude}}" title="{{flight.destination_airport_name}}">{{ flight.destination_airport_name | replace('Airport', '') | trim }}</a>
        {% endif %}

        {% if flight.scheduled_departure_time_local %} {% set
        departure_delay = flight.departure_delay_mins if
        flight.departure_delay_mins is not none else
        flight.estimated_departure_delay_mins %} 🛫 **Scheduled
        Departure:** {{ flight.scheduled_departure_time_local }} {% if
        departure_delay is not none %} {% if departure_delay > 0 %}
          - ⚠️ **Delayed: {{ departure_delay }} minutes**
        {% elif departure_delay < 0 %}
          - ✅ **Early: {{ departure_delay | abs }} minutes**
        {% endif %} {% endif %} {% if flight.real_departure_time_local %}
          - **Actual Departure:** {{ flight.real_departure_time_local }}
        {% elif flight.estimated_departure_time_local %}
          - **Estimated Departure:** {{ flight.estimated_departure_time_local }}
        {% endif %} {% endif %}

        {% if flight.scheduled_arrival_time_local %} {% set arrival_delay
        = flight.arrival_delay_mins if flight.arrival_delay_mins is not
        none else flight.estimated_arrival_delay_mins %} 🛬 **Scheduled
        Arrival:** {{ flight.scheduled_arrival_time_local }} {% if
        arrival_delay is not none %} {% if arrival_delay > 0 %}
          - ⚠️ **Delayed: {{ arrival_delay }} minutes**
        {% elif arrival_delay < 0 %}
          - ✅ **Early: {{ arrival_delay | abs }} minutes**
        {% endif %} {% endif %} {% if flight.real_arrival_time_local %}
          - **Actual Arrival:** {{ flight.real_arrival_time_local }}
        {% elif flight.estimated_arrival_time_local %}
          - **Estimated Arrival:** {{ flight.estimated_arrival_time_local }}
        {% endif %} {% endif %}

        {% if flight.aircraft_model %}
          **{{ flight.aircraft_model }}** *({{ flight.aircraft_type }})* | **Registration:** {% if flight.aircraft_registration %}[{{ flight.aircraft_registration }}](https://www.flightradar24.com/data/aircraft/{{ flight.aircraft_registration | lower }}){% endif %} {% endif %}
        {% if flight.flight_number %}
          🔗 [PlaneFinder](https://planefinder.net/flight/number/{{ flight.flight_number }}) · [FlightAware](https://www.flightaware.com/live/flight/{{ flight.airline_icao }}{{ flight.flight_number[2:] }}){% if flight.aircraft_icao %} · [adsb.fi](https://globe.adsb.fi/?icao={{ flight.aircraft_icao }}){% endif %} · [AirNav](https://www.airnavradar.com/data/flights/{{ flight.flight_number }})
        {% endif %}
        {%- set image = (flight.planespotters_photo_link | default(none)) or flight.large_aircraft_image_link or
        flight.medium_aircraft_image_link or
        flight.small_aircraft_image_link or
        flight.thumbnail_aircraft_image_link %} {% if image %}
          {% if flight.planespotters_photo_link | default(none) %}
          <a href="{{ flight.planespotters_photo_page | e }}"><img src="{{ image | e }}" alt="Aircraft photo"></a>
          Photo by <a href="{{ flight.planespotters_photo_page | e }}">{{ flight.planespotters_photographer | e }}</a> / Planespotters.net
          {% else %}
          ![]({{ image }})
          {% endif %}
        {% endif %}
        {% if flight.airline_logo_link %}
          <img src="{{ flight.airline_logo_link | e }}" alt="{{ flight.airline_name }} logo" style="display:none; background:#fff; border:1px solid rgba(0,0,0,.08); border-radius:6px; padding:2px; max-width:180px; height:auto;" onload="if(this.naturalWidth>8 &amp;&amp; this.naturalHeight>8){this.style.display='inline-block'}else{this.style.display='none'}" onerror="this.style.display='none'">
        {% endif %}

        ***

        {% endif %} {% endfor %} {% else %}
          [[empty_message]]
        {% endif %}
      card_mod:
        style:
          ha-markdown$: >
            /* Styles injected into <ha-markdown> shadow root */

            /* 1) Style only airline logos from flightradar operators path */

            img[src*="/data/operators/"],
            img[src*="/operators/"],
            img[src*="_logo"] {
              background: #fff !important;
              border: 1px solid rgba(0,0,0,.08);
              border-radius: 6px;
              padding: 2px;
              max-width: 180px; /* logo size */
              height: auto;
            }

            /* 2) Make sure other images remain untouched */

            img:not([src*="/data/operators/"]):not([src*="/operators/"]):not([src*="_logo"]) {
              background: transparent !important;
              border: none;
              padding: 0;
              max-width: 100%;
              height: auto;
            }
```

### 2) Reuse the same template for live and historic flights

Once the template is defined, you can create separate cards simply by changing the variables. The important part for historical flights is setting `flights_attribute: historic_flights`.

```
type: vertical-stack
cards:
  - type: custom:decluttering-card
    template: flight_list_card
    variables:
      - sensor_entity: sensor.visible_flights
      - flights_attribute: flights
      - card_title: "✈️☁️ Flight Overhead"
      - empty_message: "No flights overhead at the moment."
    visibility:
      - condition: numeric_state
        entity: sensor.visible_flights
        above: 0

  - type: custom:decluttering-card
    template: flight_list_card
    variables:
      - sensor_entity: sensor.visible_flights
      - flights_attribute: historic_flights
      - card_title: "🧾 Last Flights Overhead"
      - empty_message: "No recent flight history."
```

### 3) Example dashboard usage

Below is a trimmed version of a fuller dashboard setup showing how the reusable flight cards fit alongside the live counter, quick summary card, iframe, and map card.

```
type: sections
path: planes
max_columns: 3
sections:
  - type: grid
    cards:
      - type: vertical-stack
        title: 📡✈️ Flight Tracker
        cards:
          - type: entities
            entities:
              - entity: sensor.visible_flights
                name: In area
          - type: conditional
            conditions:
              - condition: numeric_state
                entity: sensor.visible_flights
                above: 0
            card:
              type: markdown
              content: >-
                {% set data = state_attr('sensor.visible_flights', 'flights') | default([], true) %}
                {% for flight in data %}
                  <a href="{{ flight.flightradar_link }}">{{ flight.flight_number }} - {{ flight.airline_name }}</a>
                {% endfor %}
          - type: iframe
            url: https://globe.adsb.fi/?enableLabels&trackLabels&zoom=13&hideSideBar&SiteLat=<Your Latitude>&SiteLon=<Your Longtitude>
            aspect_ratio: 100%
          - square: true
            type: grid
            cards:
              - type: custom:whats-that-plane-map
                entity: sensor.visible_flights
            columns: 1
            grid_options:
              columns: full

  - type: grid
    cards:
      - type: vertical-stack
        cards:
          - type: custom:decluttering-card
            template: flight_list_card
            variables:
              - sensor_entity: sensor.visible_flights
              - flights_attribute: flights
              - card_title: "✈️☁️ Flight Overhead"
              - empty_message: "No flights overhead at the moment."
          - type: custom:decluttering-card
            template: flight_list_card
            variables:
              - sensor_entity: sensor.visible_flights
              - flights_attribute: historic_flights
              - card_title: "🧾 Last Flights Overhead"
              - empty_message: "No recent flight history."
```

## Visualising recorded flights on a map card

It's possible to visualise recorded flights and their flight trails on a map card to achieve the map card shown in the video demonstration below. This is a great way to make your dashboard more interactive and gives a useful visual representation of both currently visible and recently tracked flights.

https://github.com/user-attachments/assets/43a910b3-c2c1-41b1-8d23-74874c7dbaf3

> ⚠️ Ensure that you have at least one configured entry before trying to use the map card.
>
> ⚠️ The map card requires CARTO with an API key for its raster basemap. You can register for a free API key at [CARTO Basemaps](https://carto.com/basemaps/apikey/), then add it under **Settings → Devices & services → What's that plane?! → Configure** in the `carto_api_key` field. Without a key, the card shows a key-required message and does not request map tiles.
>
> Browsers may cache tiles for up to 24 hours. Hard-refresh after adding or changing the key.

To set a key for an individual card when no integration key is configured, use:

```yaml
type: custom:whats-that-plane-map
entity: sensor.visible_flights
carto_api_key: "YOUR_KEY"
```

To add the map card to dashboards that you have control over and are able to add cards to:

To add the map card to dashboards that you have control over and are able to add cards to:

1. Click the pencil icon in the top right corner to `Edit dashboard`.
2. Click the `Add card` button in the bottom right corner.
3. Search for and click on the `Manual` card type.
4. Copy and paste the code below into the code text field.
5. Click `Save`.
6. Click `Done` in the top right corner.

> If you haven't changed the default name of the sensor, you should simply be able to copy and paste the code below and it should work with no changes required. Otherwise, please find and replace `sensor.visible_flights` with the name of your own sensor.

```
square: true
type: grid
cards:
  - type: custom:whats-that-plane-map
    entity: sensor.visible_flights
columns: 1
grid_options:
  columns: full
```

> 💡 **TIP**: To make the initial configuration process easier, you can use the map card to easily visualise your FOV cone settings.
>
> ![Placeholder: map card screenshot](example_map.jpg)
>
> Once the map card is added to your dashboard, simply change your configuration settings then refer back to the dashboard card to view how your edits change the FOV cone **(you will need to refresh the page each time)**.

**N.B.** It's important to note that when a plane leaves your defined FOV cone, its flight information will stop updating as the integration stops tracking the flight at this point. Stats are correct while it remains visible or during any configured hold period.

## Attribution

This project is based on the original [8bither0/whats-that-plane](https://github.com/8bither0/whats-that-plane) project.

This fork keeps the original concept and Home Assistant integration structure, while extending the exposed flight data, dashboard examples, and presentation options.

## Support

This repository is a fork and extension of the original project rather than an official upstream replacement. If you encounter issues specific to this fork, please open an issue here:

https://github.com/LeonArmston/whats-that-plane-leon/issues

## License

This project is licensed under the MIT License. See the [LICENSE](https://github.com/LeonArmston/whats-that-plane-leon/blob/main/LICENSE) file for details.
