import { Map, Popup } from "@vis.gl/react-maplibre";
import { useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
function Map3() {
  const [showPopup, setShowPopup] = useState(true);
  return (
    <Map
      initialViewState={{
        longitude: -100,
        latitude: 40,
        zoom: 3.5,
      }}
      mapStyle="https://demotiles.maplibre.org/style.json"
    >
      {showPopup && (
        <Popup
          longitude={-100}
          latitude={40}
          anchor="bottom"
          onClose={() => setShowPopup(false)}
        >
          You are here
        </Popup>
      )}
    </Map>
  );
}

export default Map3;
