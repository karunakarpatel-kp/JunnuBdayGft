import { View, Button } from "react-native";

import * as Location from "expo-location";
import { useEffect, useState } from "react";

const GetUserLocation = () => {
  const [userLocation, setUserLocation] =
    useState<Location.LocationObjectCoords>();

  const getLocation = async () => {
    try {
      const userPerms = await Location.requestForegroundPermissionsAsync();
      if (userPerms.granted === true) {
        const userLocation = await Location.getCurrentPositionAsync();
        setUserLocation(userLocation.coords);
      } else {
        throw new Error("Problem with user access Location", {
          cause: userPerms,
        });
      }
    } catch (error) {
      console.log(
        "Error With Location of requestForegroundPermissionsAsync ",
        error,
      );
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  console.log("UserLocation", userLocation);

  return <View></View>;
};

export default GetUserLocation;
