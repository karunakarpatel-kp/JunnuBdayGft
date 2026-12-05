import { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  FlatList,
  Pressable,
} from "react-native";
import * as Location from "expo-location";
import MapView, { MarkerType } from "Components/Common/MapView";
import { getNearbyPlaces, getCurrentLocation, Place } from "Services/places";

const DEFAULT_COORDINATE = {
  latitude: 17.385,
  longitude: 78.4867,
};

export default function MapUI() {
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<MarkerType | "all">(
    "bus_stop",
  );

  useEffect(() => {
    const loadLocationAndPlaces = async () => {
      try {
        const location = await getCurrentLocation();
        if (location) {
          setUserLocation(location);
          const places = await getNearbyPlaces(location, 5000);
          setNearbyPlaces(places);
        } else {
          setError("Location permission denied");
        }
      } catch (e) {
        setError("Failed to load location");
      } finally {
        setLoading(false);
      }
    };

    loadLocationAndPlaces();
  }, []);

  const filteredPlaces =
    selectedFilter === "all"
      ? nearbyPlaces
      : nearbyPlaces.filter((p) => p.type === selectedFilter);

  // Build markers from nearby places
  const markers = filteredPlaces.map((place) => ({
    id: place.id,
    coordinates: place.coordinate,
    title: place.name,
    snippet: place.address ?? place.type,
    type: place.type as MarkerType,
  }));

  // Add user location marker if available
  const allMarkers = userLocation
    ? [
        {
          id: "user-location",
          coordinates: userLocation,
          title: "Your Location",
          snippet: "Current position",
          type: "user" as MarkerType,
        },
        ...markers,
      ]
    : markers;

  const coordinate = userLocation ?? DEFAULT_COORDINATE;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#392474" />
        <Text style={styles.loadingText}>Finding nearby places...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{ ...coordinate, zoom: 16 }}
        markers={allMarkers}
        showUserLocation={false}
      />

      {/* Filter chips */}
      <View style={styles.filterContainer}>
        <FlatList
          data={["all", "bus_stop", "landmark", "city"]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Pressable
              style={[
                styles.filterChip,
                selectedFilter === item && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(item as any)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFilter === item && styles.filterChipTextActive,
                ]}
              >
                {item === "all"
                  ? "All"
                  : item === "bus_stop"
                    ? "Bus Stops"
                    : item === "landmark"
                      ? "Landmarks"
                      : "Cities"}
              </Text>
            </Pressable>
          )}
        />
      </View>

      {/* Nearby places list */}
      {filteredPlaces.length > 0 && (
        <View style={styles.listContainer}>
          <FlatList
            data={filteredPlaces}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Pressable style={styles.listItem}>
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemTitle}>{item.name}</Text>
                  <Text style={styles.listItemSubtitle}>
                    {item.address} ·{" "}
                    {item.type === "bus_stop"
                      ? "🚌"
                      : item.type === "landmark"
                        ? "🏛"
                        : "🏙"}{" "}
                    {Math.round((item.distance ?? 0) / 1000)} km
                  </Text>
                </View>
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  filterContainer: {
    position: "absolute",
    top: 60,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    marginRight: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  filterChipActive: {
    backgroundColor: "#392474",
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#392474",
  },
  filterChipTextActive: {
    color: "#ffffff",
  },
  listContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: 280,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
    zIndex: 10,
  },
  listItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  listItemContent: {
    flex: 1,
  },
  listItemTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  listItemSubtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
});
