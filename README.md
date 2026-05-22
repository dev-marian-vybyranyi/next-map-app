# NextMap: Geospatial Ride-Matching App

NextMap is a modern, high-performance ride-matching and trip request web application built on **Next.js 14 (App Router)**, **Supabase (PostgreSQL with PostGIS)**, and the **Google Maps JavaScript API**. 

The application enables users to request a trip between an origin and destination (geocoded via Google Places API) and dynamically finds active drivers in their vicinity using high-speed spatial queries inside PostGIS. Clicking on a driver renders their real-time estimated driving route, distance, and time to the pickup location.

---

## 🚀 Key Features

*   🗺️ **Interactive Maps**: Renders trip origins, destinations, and real-time routes using `@react-google-maps/api`.
*   🔍 **Smart Autocomplete**: Powered by `use-places-autocomplete` with geocoding, restricted to the greater London area for precise geofenced search queries.
*   ⚡ **Geospatial Driver Dispatch**: Leverages PostgreSQL + PostGIS spatial functions (`POINT` geometries and distance formulas) to fetch nearby drivers within a user-customizable radius (in meters) via Supabase RPCs.
*   🚗 **Driver ETA & Route Calculations**: Decodes Google Directions polyline data (using `@mapbox/polyline`) to overlay the driver’s route to the origin, along with calculating precise distance and travel duration.
*   📐 **Modern Architecture**: Incorporates **Next.js Server Components (RSC)** for fast data fetching and **Client Components** for heavy map interactivity.
*   💅 **Tailwind CSS Styling**: Fully responsive, clean layout with customizable options.

---

## 🛠️ Tech Stack

### Frontend & APIs
*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Libraries**: React 18, Tailwind CSS
*   **Mapping & Geocoding**: 
    *   Google Maps JavaScript API
    *   `@react-google-maps/api`
    *   `use-places-autocomplete`
    *   `@mapbox/polyline`
    *   `react-cool-onclickoutside`

### Database & Backend
*   **Service**: [Supabase](https://supabase.com/)
*   **Engine**: PostgreSQL + PostGIS extension (for spatial/location queries)

---

## 📂 Project Structure

```text
├── app/
│   ├── layout.js                     # Root layout injecting Google Maps script
│   ├── page.js                       # Home landing page with links
│   ├── globals.css                   # Global CSS and Tailwind directives
│   ├── RootComponents/               # Top-level shared layout components
│   │   └── Header.js                 # Global navigation bar
│   ├── request/                      # Main trip creation flow
│   │   ├── page.js                   # Trip request entry point
│   │   └── RequestComponents/        # Autocomplete search & request map components
│   │       ├── ParentRequestComponent.js
│   │       ├── RequestForm.js
│   │       ├── PlaceSearchOrigin.js
│   │       ├── PlaceSearchDestination.js
│   │       └── MapComponent.js       # Preview map during trip creation
│   └── request/[id]/                 # Trip dispatch & matching details (Dynamic Route)
│       ├── page.js                   # Dynamic detail page loader (RSC)
│       └── DetailComponents/         # Spatial matching & driver rendering components
│           ├── ParentDetailComponent.js
│           ├── DetailMapComponent.js # Interactive map showing nearby drivers & ETA routes
│           └── StarRating.js         # Driver rating UI visualizer
├── lib/
│   └── supabase.js                   # Supabase client instantiation
├── package.json                      # Dependency configuration
└── tailwind.config.js                # Tailwind CSS configuration
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository and install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and define the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Maps API Configuration
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3. Database Setup (Supabase / PostGIS)
To power the geospatial features, your Supabase PostgreSQL instance requires the **PostGIS** extension enabled and the following tables/functions configured:

#### SQL Schema Context
*   **`requests` Table**:
    *   `id` (UUID)
    *   `origin` (`GEOMETRY(Point, 4326)`)
    *   `destination` (`GEOMETRY(Point, 4326)`)
*   **`drivers` Table**:
    *   `id` (UUID)
    *   `driver_username` (Text)
    *   `driver_rating` (Numeric)
    *   `driver_position` (`GEOMETRY(Point, 4326)`)

#### PostGIS RPC Functions
*   **`get_nearby_drivers(request_id UUID, radius_meters NUMERIC)`**:
    Calculates driver distances using `ST_DWithin` and `ST_Distance` based on the request's origin point and returns drivers within the radius limit.
*   **`get_request_by_id(request_id UUID)`**:
    Returns details for the requested trip with origin and destination parsed/rendered as WKT (Well-Known Text).

---

## 🧑‍💻 Running Locally

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.
