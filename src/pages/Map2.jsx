import { Map } from "@vis.gl/react-maplibre";
import YouAreHere from "../components/YouAreHere";

import "maplibre-gl/dist/maplibre-gl.css";

let location = { latitude: 9.0245, longitude: 38.7485 };
const aratKilo = { latitude: 9.033, longitude: 38.763 };
location = { latitude: 8.9806034, longitude: 38.7577605 };

function Map2() {
  return (
    <Map
      initialViewState={{
        latitude: location.latitude,
        longitude: location.longitude,
        zoom: 18,
      }}
      style={{ width: 700, height: 700 }}
      mapStyle="https://tiles.openfreemap.org/styles/liberty"
    >
      <YouAreHere latitude={location.latitude} longitude={location.longitude} />
    </Map>
  );
}

export default Map2;
