import { KeyboardEvent } from "react";
import {
  ZoomableGroup,
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
} from "react-simple-maps";
import WORLD_MAP from "./mapDatas";
import "../../styles/map.css";
import Tooltip from "@mui/material/Tooltip";
import EvenementTooltip from "./EvenementTooltip";
import Isortie from "../types/Isortie";
import { useNavigate } from "react-router-dom";

export default function MapEvents({ evenements }: { evenements: Isortie[] }) {
  const navigate = useNavigate();
  const located = evenements.filter((e) => e.coordonnées?.length === 2);
  if (located.length === 0) return null;

  return (
    <>
      <div className="map_events">
      <ComposableMap
        width={500}
        height={500}
        projection="geoAzimuthalEqualArea"
        projectionConfig={{
          rotate: [-2.5, -47.0, 0],
          scale: 2400,
        }}
      >
        <Graticule stroke="#EAEAEC" />
        <ZoomableGroup>
          <Geographies geography={WORLD_MAP}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#cac9cc"
                  stroke="#EAEAEC"
                  style={{
                    default: {
                      fill: "#6399bb",
                      stroke: "#D6D6DA",
                      outline: "none",
                    },
                    hover: {
                      fill: "#8EB5CD",
                      stroke: "#D6D6DA",
                      outline: "none",
                    },
                    pressed: {
                      fill: "#dde0f0",
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>
          {located.map((evenement) => {
            return (
              <Tooltip
                leaveDelay={400}
                title={<EvenementTooltip evenement={evenement} />}
                arrow
                key={`tooltip-${evenement._id}`}
              >
                <Marker
                  coordinates={evenement.coordonnées!}
                  tabIndex={0}
                  role="button"
                  aria-label={`Voir l'évènement ${evenement.name}`}
                  onClick={() => navigate(`/sortie/${evenement._id}`)}
                  onKeyDown={(e: KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate(`/sortie/${evenement._id}`);
                    }
                  }}
                >
                  <g
                    fill="#3867a8"
                    stroke="#3867a8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="m 8 0 c -3.3125 0 -6 2.6875 -6 6 c 0.007812 0.710938 0.136719 1.414062 0.386719 2.078125 l -0.015625 -0.003906 c 0.636718 1.988281 3.78125 5.082031 5.625 6.929687 h 0.003906 v -0.003906 c 1.507812 -1.507812 3.878906 -3.925781 5.046875 -5.753906 c 0.261719 -0.414063 0.46875 -0.808594 0.585937 -1.171875 l -0.019531 0.003906 c 0.25 -0.664063 0.382813 -1.367187 0.386719 -2.078125 c 0 -3.3125 -2.683594 -6 -6 -6 z m 0 3.691406 c 1.273438 0 2.308594 1.035156 2.308594 2.308594 s -1.035156 2.308594 -2.308594 2.308594 c -1.273438 -0.003906 -2.304688 -1.035156 -2.304688 -2.308594 c -0.003906 -1.273438 1.03125 -2.304688 2.304688 -2.308594 z m 0 0"
                      fill="#3867a8"
                    />
                  </g>
                </Marker>
              </Tooltip>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
      </div>
      <div>
        (Cliquez sur les icônes de la carte pour accèder à l'évènement
        correspondant)
      </div>
    </>
  );
}
