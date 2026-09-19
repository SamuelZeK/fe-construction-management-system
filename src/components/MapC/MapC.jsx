// import * as React from "react";
import { Map, Marker } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import placeholder from "./placeholder.png";

function MapC() {
  return (
    <>
      <h1>h1</h1>
      <Map
        initialViewState={{
          longitude: -100,
          latitude: 40,
          zoom: 3.5,
        }}
        style={{ width: 600, height: 400 }}
        mapStyle="https://demotiles.maplibre.org/style.json"
      >
        <Marker longitude={-100} latitude={40} anchor="bottom">
          <img src={placeholder} width={30} height={30} />
        </Marker>
      </Map>
    </>
  );
}

// import * as React from 'react';
// import { Map } from "@vis.gl/react-maplibre";
// import "maplibre-gl/dist/maplibre-gl.css"; // See notes below

// function MapC() {
//   return (
//     <Map
//       initialViewState={{
//         longitude: -100,
//         latitude: 40,
//         zoom: 3.5,
//       }}
//       style={{ width: 600, height: 400 }}
//       mapStyle="https://demotiles.maplibre.org/style.json"
//     />
//   );
// }

export default MapC;
