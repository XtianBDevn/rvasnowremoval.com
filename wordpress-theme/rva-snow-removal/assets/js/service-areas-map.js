/**
 * RVA Snow Removal - Interactive Service Areas Map
 * Uses Leaflet.js with OpenStreetMap tiles
 *
 * @package RVA_Snow_Removal
 */

(function () {
  'use strict';

  // Wait for DOM ready
  document.addEventListener('DOMContentLoaded', initServiceAreaMap);

  function initServiceAreaMap() {
    const mapContainer = document.getElementById('service-areas-map');
    if (!mapContainer) return;

    // Initialize map centered on Richmond, VA
    const map = L.map('service-areas-map', {
      center: [37.5407, -77.4360],
      zoom: 10,
      scrollWheelZoom: false, // Disable scroll zoom for better UX
      zoomControl: true,
    });

    // Add OpenStreetMap tiles with winter-friendly styling
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Service area configurations
    const serviceAreas = [
      {
        name: 'City of Richmond',
        color: '#0ea5e9', // sky-500
        fillColor: '#0ea5e9',
        description: 'Downtown, Fan District, Museum District, Church Hill, Northside, Southside',
        responseTime: '20-30 min',
        center: [37.5407, -77.4360],
        // Approximate polygon for Richmond City
        coordinates: [
          [37.5850, -77.5200],
          [37.5850, -77.3800],
          [37.5600, -77.3600],
          [37.5200, -77.3700],
          [37.4900, -77.4000],
          [37.4800, -77.4500],
          [37.4900, -77.5000],
          [37.5200, -77.5300],
          [37.5600, -77.5300],
        ],
      },
      {
        name: 'Henrico County',
        color: '#22c55e', // green-500
        fillColor: '#22c55e',
        description: 'Short Pump, West End, Lakeside, Glen Allen, Sandston, East End',
        responseTime: '30-45 min',
        center: [37.5950, -77.4200],
        // Approximate polygon for Henrico
        coordinates: [
          [37.6800, -77.6500],
          [37.7000, -77.5000],
          [37.6800, -77.3200],
          [37.6200, -77.2800],
          [37.5600, -77.3000],
          [37.5200, -77.3200],
          [37.5000, -77.3600],
          [37.5200, -77.4000],
          [37.5400, -77.4800],
          [37.5300, -77.5500],
          [37.5600, -77.6200],
          [37.6200, -77.6600],
        ],
      },
      {
        name: 'Chesterfield County',
        color: '#f59e0b', // amber-500
        fillColor: '#f59e0b',
        description: 'Midlothian, Bon Air, Chester, Brandermill, Woodlake, Moseley',
        responseTime: '30-45 min',
        center: [37.3800, -77.5000],
        // Approximate polygon for Chesterfield
        coordinates: [
          [37.5000, -77.6500],
          [37.5200, -77.5500],
          [37.5000, -77.4200],
          [37.4600, -77.3800],
          [37.4000, -77.3500],
          [37.3200, -77.3200],
          [37.2600, -77.3800],
          [37.2400, -77.5000],
          [37.2800, -77.6200],
          [37.3600, -77.6800],
          [37.4400, -77.6800],
        ],
      },
      {
        name: 'Hanover County',
        color: '#8b5cf6', // violet-500
        fillColor: '#8b5cf6',
        description: 'Mechanicsville, Ashland, Atlee, Beaverdam, Montpelier',
        responseTime: '35-50 min',
        center: [37.7500, -77.4700],
        // Approximate polygon for Hanover
        coordinates: [
          [37.8500, -77.6000],
          [37.8800, -77.4500],
          [37.8500, -77.3000],
          [37.7500, -77.2500],
          [37.6800, -77.2800],
          [37.6500, -77.3500],
          [37.6800, -77.5000],
          [37.7000, -77.5800],
          [37.7800, -77.6200],
        ],
      },
    ];

    // Store polygon layers for interaction
    const polygonLayers = [];
    const markerLayers = [];

    // Create polygons and markers for each service area
    serviceAreas.forEach((area, index) => {
      // Create polygon
      const polygon = L.polygon(area.coordinates, {
        color: area.color,
        weight: 3,
        opacity: 0.8,
        fillColor: area.fillColor,
        fillOpacity: 0.25,
        className: 'service-area-polygon',
      }).addTo(map);

      // Store original style for reset
      const originalStyle = {
        fillOpacity: 0.25,
        weight: 3,
      };

      // Hover effects for polygon
      polygon.on('mouseover', function (e) {
        this.setStyle({
          fillOpacity: 0.45,
          weight: 5,
        });
        this.bringToFront();
        highlightAreaCard(area.name);
      });

      polygon.on('mouseout', function (e) {
        this.setStyle(originalStyle);
        unhighlightAreaCard(area.name);
      });

      // Click to show popup
      polygon.on('click', function (e) {
        map.flyTo(area.center, 11, { duration: 0.5 });
      });

      polygonLayers.push({ polygon, area });

      // Create custom marker icon
      const markerIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div class="marker-pin" style="background-color: ${area.color};">
            <i class="fas fa-snowflake"></i>
          </div>
          <div class="marker-pulse" style="background-color: ${area.color};"></div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
      });

      // Create marker
      const marker = L.marker(area.center, {
        icon: markerIcon,
        title: area.name,
      }).addTo(map);

      // Popup content
      const popupContent = `
        <div class="map-popup">
          <h3 class="popup-title" style="border-left-color: ${area.color};">${area.name}</h3>
          <p class="popup-description">${area.description}</p>
          <div class="popup-meta">
            <span class="popup-response">
              <i class="fas fa-clock"></i> ${area.responseTime} response
            </span>
          </div>
          <a href="#" class="popup-cta" onclick="scrollToQuote(event)">
            Get a Quote <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 280,
        className: 'custom-popup',
      });

      // Marker hover effects
      marker.on('mouseover', function (e) {
        this.openPopup();
        polygon.setStyle({
          fillOpacity: 0.45,
          weight: 5,
        });
        polygon.bringToFront();
        highlightAreaCard(area.name);
      });

      marker.on('mouseout', function (e) {
        polygon.setStyle(originalStyle);
        unhighlightAreaCard(area.name);
      });

      markerLayers.push({ marker, area });
    });

    // Add legend
    const legend = L.control({ position: 'bottomright' });
    legend.onAdd = function (map) {
      const div = L.DomUtil.create('div', 'map-legend');
      let legendHtml = '<h4><i class="fas fa-snowplow"></i> Service Areas</h4>';

      serviceAreas.forEach((area) => {
        legendHtml += `
          <div class="legend-item" data-area="${area.name}">
            <span class="legend-color" style="background-color: ${area.color};"></span>
            <span class="legend-label">${area.name}</span>
          </div>
        `;
      });

      div.innerHTML = legendHtml;
      return div;
    };
    legend.addTo(map);

    // Legend item hover effects
    setTimeout(() => {
      document.querySelectorAll('.legend-item').forEach((item) => {
        item.addEventListener('mouseenter', function () {
          const areaName = this.getAttribute('data-area');
          polygonLayers.forEach(({ polygon, area }) => {
            if (area.name === areaName) {
              polygon.setStyle({ fillOpacity: 0.5, weight: 5 });
              polygon.bringToFront();
            }
          });
        });

        item.addEventListener('mouseleave', function () {
          polygonLayers.forEach(({ polygon }) => {
            polygon.setStyle({ fillOpacity: 0.25, weight: 3 });
          });
        });

        item.addEventListener('click', function () {
          const areaName = this.getAttribute('data-area');
          const found = polygonLayers.find(({ area }) => area.name === areaName);
          if (found) {
            map.flyTo(found.area.center, 11, { duration: 0.5 });
            markerLayers.find(({ area }) => area.name === areaName)?.marker.openPopup();
          }
        });
      });
    }, 100);

    // Enable scroll zoom when map is focused
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur', () => map.scrollWheelZoom.disable());

    // Add zoom control hint
    const zoomHint = L.control({ position: 'topright' });
    zoomHint.onAdd = function () {
      const div = L.DomUtil.create('div', 'zoom-hint');
      div.innerHTML = '<i class="fas fa-mouse"></i> Click map to enable scroll zoom';
      return div;
    };
    zoomHint.addTo(map);

    // Fit bounds to show all service areas
    const allCoords = serviceAreas.flatMap((area) => area.coordinates);
    const bounds = L.latLngBounds(allCoords);
    map.fitBounds(bounds.pad(0.1));
  }

  // Helper: Highlight corresponding area card
  function highlightAreaCard(areaName) {
    const cards = document.querySelectorAll('.service-area-card');
    cards.forEach((card) => {
      if (card.dataset.area === areaName) {
        card.classList.add('is-highlighted');
      }
    });
  }

  // Helper: Remove highlight from area card
  function unhighlightAreaCard(areaName) {
    const cards = document.querySelectorAll('.service-area-card');
    cards.forEach((card) => {
      if (card.dataset.area === areaName) {
        card.classList.remove('is-highlighted');
      }
    });
  }

  // Global function to scroll to quote section
  window.scrollToQuote = function (event) {
    event.preventDefault();
    const quoteSection = document.querySelector('.emergency-cta');
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = rvaSnowMap?.quoteUrl || '/quote/';
    }
  };
})();
