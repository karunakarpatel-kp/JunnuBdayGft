import * as Location from "expo-location";

// Types for our places data
export interface Place {
  id: string;
  name: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
  type: "bus_stop" | "landmark" | "city" | "transit_station";
  address?: string;
  distance?: number; // in meters
}

// Mock data for bus stops in Hyderabad area
// In production, this would come from a backend API or local database
const MOCK_BUS_STOPS: Place[] = [
  {
    id: "bus-stop-1",
    name: "Hyderabad Central Bus Station",
    coordinate: { latitude: 17.385, longitude: 78.4867 },
    type: "bus_stop",
    address: "MG Road, Hyderabad",
  },
  {
    id: "bus-stop-2",
    name: "Secunderabad Bus Depot",
    coordinate: { latitude: 17.44, longitude: 78.498 },
    type: "bus_stop",
    address: "Secunderabad",
  },
  {
    id: "bus-stop-3",
    name: "Koti Bus Stop",
    coordinate: { latitude: 17.395, longitude: 78.482 },
    type: "bus_stop",
    address: "Koti, Hyderabad",
  },
  {
    id: "bus-stop-4",
    name: "Abids Bus Stop",
    coordinate: { latitude: 17.39, longitude: 78.475 },
    type: "bus_stop",
    address: "Abids, Hyderabad",
  },
  {
    id: "bus-stop-5",
    name: "Nampally Bus Stop",
    coordinate: { latitude: 17.388, longitude: 78.472 },
    type: "bus_stop",
    address: "Nampally, Hyderabad",
  },
];

const MOCK_LANDMARKS: Place[] = [
  {
    id: "landmark-1",
    name: "Charminar",
    coordinate: { latitude: 17.3616, longitude: 78.4747 },
    type: "landmark",
    address: "Charminar, Hyderabad",
  },
  {
    id: "landmark-2",
    name: "Golconda Fort",
    coordinate: { latitude: 17.3833, longitude: 78.4011 },
    type: "landmark",
    address: "Golconda, Hyderabad",
  },
  {
    id: "landmark-3",
    name: "Hussain Sagar Lake",
    coordinate: { latitude: 17.4239, longitude: 78.4738 },
    type: "landmark",
    address: "Hyderabad",
  },
  {
    id: "landmark-4",
    name: "Birla Mandir",
    coordinate: { latitude: 17.4062, longitude: 78.4692 },
    type: "landmark",
    address: "Naubat Pahad, Hyderabad",
  },
  {
    id: "landmark-5",
    name: "Salar Jung Museum",
    coordinate: { latitude: 17.3712, longitude: 78.4804 },
    type: "landmark",
    address: "Darulshifa, Hyderabad",
  },
];

const CITIES: Place[] = [
  {
    id: "city-hyderabad",
    name: "Hyderabad",
    coordinate: { latitude: 17.385, longitude: 78.4867 },
    type: "city",
  },
  {
    id: "city-secunderabad",
    name: "Secunderabad",
    coordinate: { latitude: 17.44, longitude: 78.498 },
    type: "city",
  },
];

// Calculate distance between two coordinates in meters
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371000; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

export async function getNearbyPlaces(
  userLocation: { latitude: number; longitude: number },
  radiusMeters: number = 5000,
): Promise<Place[]> {
  // In production, replace this with actual API call:
  // - Google Places API Nearby Search
  // - Your own backend with PostGIS
  // - Local database query

  const allPlaces = [...MOCK_BUS_STOPS, ...MOCK_LANDMARKS, ...CITIES];

  return allPlaces
    .map((place) => ({
      ...place,
      distance: calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        place.coordinate.latitude,
        place.coordinate.longitude,
      ),
    }))
    .filter((place) => (place.distance ?? 0) <= radiusMeters)
    .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
}

export async function getCurrentLocation(): Promise<{
  latitude: number;
  longitude: number;
} | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return null;

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch {
    return null;
  }
}
