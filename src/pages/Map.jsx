// import * as React from "react";
import { Map as M } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css"; // See notes below
import { RMap } from "maplibre-react-components";

const mountain = [6.4546, 46.1067];

// function Map() {
//   return (
//     <RMap
//       minZoom={6}
//       initialCenter={mountain}
//       initialZoom={8}
//       mapStyle="https://openmaptiles.geo.data.gouv.fr/styles/osm-bright/style.json"
//     />
//   );
// }
// export default Map;

function Map() {
  return (
    <M
      initialViewState={{
        longitude: 100,
        latitude: 40,
        zoom: 4,
      }}
      style={{ width: 800, height: 800 }}
      mapStyle="https://tiles.openfreemap.org/styles/liberty"
    />
  );
}

export default Map;
