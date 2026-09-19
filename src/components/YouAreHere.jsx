import { Popup, useMap } from "@vis.gl/react-maplibre";
import { useState, useEffect } from "react";

function YouAreHere({ latitude, longitude }) {
  const [location, setLocation] = useState({ latitude: null, longitude: null });
  const [status, setStatus] = useState(null);
  const { current: map } = useMap();
  setLocation({ latitude, longitude });

  /* 
  if (!navigator.geolocation) {
    setStatus("Geolocation is not supported by your browser");
  } else {
    navigator.geolocation.getCurrentPosition(
      (position) =>
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      () => setStatus("Unable to get location"),
    );
  }

 */
  useEffect(() => {
    if (!map) return;
    (async () => map.flyTo({ center: location, zoom: 8 }))();
  }, [map]);
  return (
    <Popup longitude={location.longitude} latitude={location.latitude}>
      You are here
    </Popup>
  );
}

export default YouAreHere;
