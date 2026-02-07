// import React, { useEffect, useState } from "react";
// import { csv } from "d3-fetch";
// import { scaleLinear } from "d3-scale";
// import {
//     ComposableMap,
//     Geographies,
//     Geography,

// } from "react-simple-maps";

// const geoUrl = "/features.json";

// const colorScale = scaleLinear()
//     .domain([0.25, 0.58])
//     .range(["white", "black"]);

// const Map = () => {
//     const [data, setData] = useState([]);

//     useEffect(() => {
//         csv(`/vulnerability.csv`).then((data) => {
//             setData(data);
//         });
//     }, []);
//     return (
//         <ComposableMap
//             projectionConfig={{
//                 rotate: [-10, 0, 0],
//                 scale: 147
//             }}
//         >

//             {data.length > 0 && (
//                 <Geographies geography={geoUrl}>
//                     {({ geographies }) =>
//                         geographies.map((geo) => {
//                             const d = data.find((s) => s.ISO3 === geo.id);
//                             return (
//                                 <Geography
//                                     key={geo.rsmKey}
//                                     geography={geo}
//                                     fill={d ? colorScale(d["2000"]) : "#F5F4F6"}
//                                     style={{
//                                         default: { outline: "none" },
//                                         hover: { outline: "none", cursor: "pointer", },
//                                         pressed: { outline: "none", backgroundColor: "black" },
//                                     }}
//                                 />
//                             );
//                         })
//                     }
//                 </Geographies>
//             )}
//         </ComposableMap>
//     );
// };

// export default Map;
