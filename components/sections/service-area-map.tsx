"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker as LeafletMarker } from "leaflet";
import {
  serviceAreaLocations,
  serviceAreaMap,
  serviceAreaSelectionEvent,
} from "@/data/site";

type ServiceAreaMapProps = {
  openMapUrl: string;
};

type LocationSelection = {
  id: string;
  request: number;
};

export function ServiceAreaMap({ openMapUrl }: ServiceAreaMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef(new Map<string, LeafletMarker>());
  const selectionRequestRef = useRef(0);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [selection, setSelection] = useState<LocationSelection | null>(null);

  useEffect(() => {
    function handleLocationSelection(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") {
        return;
      }

      if (serviceAreaLocations.some(({ id }) => id === event.detail)) {
        setSelection({
          id: event.detail,
          request: ++selectionRequestRef.current,
        });
      }
    }

    window.addEventListener(serviceAreaSelectionEvent, handleLocationSelection);
    return () => {
      window.removeEventListener(serviceAreaSelectionEvent, handleLocationSelection);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    let observer: IntersectionObserver | null = null;

    async function loadMap() {
      try {
        const L = await import("leaflet");
        const container = mapContainerRef.current;
        if (cancelled || !container) return;

        const activeMap = L.map(container, {
          center: L.latLng(serviceAreaMap.center[0], serviceAreaMap.center[1]),
          zoom: 8,
          zoomControl: false,
          scrollWheelZoom: false,
        });
        map = activeMap;

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(activeMap);
        L.control.zoom({ position: "topright" }).addTo(activeMap);

        const markers = new Map<string, LeafletMarker>();
        const bounds = L.latLngBounds(
          serviceAreaLocations.map(({ coordinates }) =>
            L.latLng(coordinates[0], coordinates[1]),
          ),
        );

        serviceAreaLocations.forEach((location) => {
          const isBase = location.isBase === true;
          const marker = L.marker(
            L.latLng(location.coordinates[0], location.coordinates[1]),
            {
              alt: isBase
                ? `${location.name}, company base`
                : location.name,
              title: location.name,
              keyboard: true,
              riseOnHover: true,
              icon: L.divIcon({
                className: "cs-map-icon",
                html: `<span class="cs-map-pin${isBase ? " cs-map-pin--base" : ""}" aria-hidden="true"></span>`,
                iconSize: [44, 50],
                iconAnchor: [22, 46],
                popupAnchor: [0, -42],
              }),
            },
          );
          const popupContent = document.createElement("div");
          const popupTitle = document.createElement("strong");
          popupTitle.textContent = location.name;
          popupContent.className = "cs-map-popup";
          popupContent.append(popupTitle);

          if (isBase) {
            const baseLabel = document.createElement("span");
            baseLabel.textContent = "Company base";
            popupContent.append(baseLabel);
          }

          marker
            .bindPopup(popupContent, { closeButton: true, offset: [0, -2] })
            .on("click", () =>
              setSelection({
                id: location.id,
                request: ++selectionRequestRef.current,
              }),
            )
            .addTo(activeMap);
          markers.set(location.id, marker);
        });

        activeMap.fitBounds(bounds, { padding: [32, 32], maxZoom: 9 });
        mapRef.current = activeMap;
        markersRef.current = markers;
        setMapReady(true);
      } catch (error: unknown) {
        if (cancelled) return;
        console.error("Unable to load the service area map.", error);
        setMapError(true);
      }
    }

    const container = mapContainerRef.current;
    if (!container) return;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            void loadMap();
          }
        },
        { rootMargin: "200px 0px" },
      );
      observer.observe(container);
    } else {
      void loadMap();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      map?.remove();
      if (mapRef.current === map) {
        mapRef.current = null;
        markersRef.current.clear();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapReady || !selection) return;

    const map = mapRef.current;
    const marker = markersRef.current.get(selection.id);
    if (!map || !marker) return;

    const shouldAnimate =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.setView(marker.getLatLng(), Math.max(map.getZoom(), 10), {
      animate: shouldAnimate,
      duration: 0.55,
    });
    marker.openPopup();
    marker.getElement()?.focus({ preventScroll: true });
  }, [mapReady, selection]);

  const selectedLocation = serviceAreaLocations.find(
    ({ id }) => id === selection?.id,
  );

  return (
    <>
      <div
        ref={mapContainerRef}
        role="region"
        aria-label="Interactive map of Darlington and nearby South Carolina communities"
        className="h-[360px] w-full bg-[#e1e9e7] sm:h-[440px] lg:h-[520px]"
      />
      {mapError && (
        <p
          role="alert"
          className="border-t border-border bg-white px-4 py-3 text-sm text-muted"
        >
          The interactive map could not be loaded.{" "}
          <a
            href={openMapUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-brand underline underline-offset-2"
          >
            View the area on OpenStreetMap
          </a>
          .
        </p>
      )}
      <p className="sr-only" aria-live="polite">
        {selectedLocation
          ? `${selectedLocation.name}${selectedLocation.isBase ? ", company base" : ""} selected on the map.`
          : ""}
      </p>
    </>
  );
}
