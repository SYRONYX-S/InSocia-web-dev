'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';

const fieldLocations = [
  {
    id: 'kozhikode-hq',
    name: 'Kozhikode (HQ) & Calicut Coast',
    state: 'Kerala',
    coords: [11.2588, 75.7804],
    client: 'Reliance Foundation · ICMAI SAO · Thanal DRT',
    summary: 'InSocia Headquarters, Early Alert Warning System Evaluation (160+ fisherfolk), and Social Stock Exchange Summit.',
  },
  {
    id: 'wayanad',
    name: 'Wayanad & Meppadi Belt',
    state: 'Kerala',
    coords: [11.6854, 76.1320],
    client: 'UN Women · CIGI',
    summary: 'UN Women Spice Workers Data Coordination, Landslide CDC Detailed Project Report (100+ affected households), and Tea-Plantation Study.',
  },
  {
    id: 'adimali-idukki',
    name: 'Adimali & Idukki District',
    state: 'Kerala',
    coords: [10.0112, 76.9522],
    client: 'Serve Rural · Magic Bus Foundation',
    summary: 'Baseline Evaluation of Clean Adimali Waste Management across all 24 wards and tribal youth school evaluations.',
  },
  {
    id: 'kochi',
    name: 'Suburban Kochi',
    state: 'Kerala',
    coords: [9.9312, 76.2673],
    client: 'Cochin Academy',
    summary: 'Socio-economic and skills mapping for human resource development and local employment pathways.',
  },
  {
    id: 'bangalore',
    name: 'Bangalore (Regional Office)',
    state: 'Karnataka',
    coords: [12.9716, 77.5946],
    client: 'Nangia & Co. (QCI ZED) · Regional Operations',
    summary: 'Regional operations hub and MSME quality impact assessment under QCI ZED certifications across Karnataka.',
  },
  {
    id: 'western-ghats',
    name: 'Karnataka–Tamil Nadu Tribal Belt',
    state: 'Karnataka & Tamil Nadu',
    coords: [11.9500, 76.6000],
    client: 'Nature Conservation Foundation (NCF)',
    summary: 'Mixed-method evaluation of Human–Wildlife Conflict mitigation with 200+ tribal respondents near forest fringes.',
  },
  {
    id: 'nagpur-pardhi',
    name: 'Nagpur & Pardhi Districts',
    state: 'Maharashtra',
    coords: [21.1458, 79.0882],
    client: 'Indian Institute of Corporate Affairs (IICA) · MSSRF',
    summary: 'CSR healthcare impact evaluations (200+ stakeholders) and MSSRF national study on climate-linked gendered vulnerabilities.',
  },
  {
    id: 'up-spice',
    name: 'Spice Farmer Clusters',
    state: 'Uttar Pradesh',
    coords: [26.8467, 80.9462],
    client: 'Fairtrade International',
    summary: 'Multi-state need assessment and quantitative/FGD data operations with spice farming communities.',
  },
];

export default function GisFieldMap() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const [selectedId, setSelectedId] = useState(fieldLocations[0].id);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [16.5, 77.5],
      zoom: 5,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const tilePane = map.getPane('tilePane');
    if (tilePane) {
      tilePane.style.filter = 'grayscale(88%) contrast(95%) brightness(103%)';
    }

    fieldLocations.forEach((loc) => {
      const marker = L.circleMarker(loc.coords, {
        radius: 8,
        fillColor: '#ED572B',
        color: '#FFFFFF',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family: Inter, sans-serif; min-width: 190px;">
          <div style="font-size: 11px; font-weight: 700; color: #ED572B; text-transform: uppercase;">${loc.state}</div>
          <div style="font-size: 14px; font-weight: 700; color: #171717; margin: 2px 0 4px;">${loc.name}</div>
          <div style="font-size: 12px; color: #404040; line-height: 1.4;">${loc.summary}</div>
        </div>`
      );

      marker.on('click', () => {
        setSelectedId(loc.id);
      });

      markersRef.current[loc.id] = marker;
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const focusLocation = (loc) => {
    setSelectedId(loc.id);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[loc.id];
    if (map && marker) {
      map.flyTo(loc.coords, 8, { duration: 0.8 });
      marker.openPopup();
    }
  };

  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Map Canvas */}
      <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[480px] bg-[#F7F6F3]">
        <div ref={mapContainerRef} className="w-full h-full min-h-[380px] lg:min-h-[480px] z-10" />
      </div>

      {/* Interactive Field Site Index */}
      <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-neutral-200 flex flex-col max-h-[480px]">
        <div className="p-5 border-b border-neutral-200 bg-[#F7F6F3]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-600">
            <MapPin className="w-3.5 h-3.5" />
            <span>GIS Field-Presence Index</span>
          </div>
          <p className="text-xs text-ink-soft mt-1">
            Select a study region to inspect coordinates, partners, and field scope.
          </p>
        </div>

        <div
          data-lenis-prevent
          className="divide-y divide-neutral-200 overflow-y-auto flex-1 light-scrollbar"
        >
          {fieldLocations.map((loc) => {
            const active = loc.id === selectedId;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => focusLocation(loc)}
                className={`w-full text-left p-4 transition-colors ${active ? 'bg-primary-50/60 border-l-2 border-primary-500' : 'hover:bg-[#F7F6F3]'
                  }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-bold text-ink">{loc.name}</span>
                  <span className="text-[11px] font-semibold text-primary-600 shrink-0">{loc.state}</span>
                </div>
                <div className="text-xs font-medium text-ink-muted mt-0.5">{loc.client}</div>
                <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">{loc.summary}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
