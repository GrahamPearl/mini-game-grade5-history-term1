/**
 * Port Natal Chronicles — Version 8
 * Regional Map Controller & Simulation Coordinator (1824–1920s)
 *
 * Scale: 84 rows x 120 cols hex grid (~5 km per hex)
 * Calibration: Hillcrest <-> Durban distance ~35 km (7 hex steps)
 */

import { HexMap } from './hex-map.js';

export class PortNatalApp {
  constructor(options = {}) {
    this.version = 8;
    this.gridConfig = {
      rows: 84,
      cols: 120,
      hexSizeKm: 5,
      referenceRoute: {
        from: 'Hillcrest',
        to: 'Durban',
        distanceKm: 35,
        hexSteps: 7
      }
    };

    this.state = {
      year: options.startYear || 1824,
      endYear: options.endYear || 1929,
      selectedHex: null,
      pan: { x: 0, y: 0 },
      zoom: 1,
      showElevationMeters: true,
      activeLayer: 'topography'
    };

    this.landmarks = this.createDefaultLandmarks();
    this.map = new HexMap({
      rows: this.gridConfig.rows,
      cols: this.gridConfig.cols,
      hexSizeKm: this.gridConfig.hexSizeKm,
      landmarks: this.landmarks,
      showElevationMeters: this.state.showElevationMeters
    });
  }

  createDefaultLandmarks() {
    // Calibrated so Hillcrest to Durban spans 7 hexes (~35 km at 5 km/hex)
    return {
      durban: { id: 'durban', name: 'Durban (Port Natal)', row: 44, col: 96, region: 'Coastal Plain' },
      hillcrest: { id: 'hillcrest', name: 'Hillcrest', row: 44, col: 89, region: 'Escarpment' },
      pietermaritzburg: { id: 'pietermaritzburg', name: 'Pietermaritzburg', row: 42, col: 74, region: 'Midlands' },
      johannesburg: { id: 'johannesburg', name: 'Johannesburg', row: 14, col: 52, region: 'Highveld Plateau' },
      eastLondon: { id: 'eastLondon', name: 'East London', row: 76, col: 44, region: 'Coastal Plain' },
      maputoBay: { id: 'maputoBay', name: 'Delagoa / Maputo Route', row: 8, col: 112, region: 'Northern Corridor' }
    };
  }

  /**
   * Axial / offset hex distance converted to kilometers at 5 km per hex.
   */
  calculateHexDistanceKm(a, b) {
    const steps = this.map.getHexDistance(a, b);
    return {
      steps,
      distanceKm: steps * this.gridConfig.hexSizeKm
    };
  }

  getHillcrestToDurbanCalibration() {
    const hc = this.landmarks.hillcrest;
    const dbn = this.landmarks.durban;
    const measured = this.calculateHexDistanceKm(hc, dbn);
    return {
      ...measured,
      targetDistanceKm: this.gridConfig.referenceRoute.distanceKm,
      targetSteps: this.gridConfig.referenceRoute.hexSteps
    };
  }

  selectHex(row, col) {
    if (!this.map.isInBounds(row, col)) {
      return null;
    }
    const tile = this.map.getTile(row, col);
    this.state.selectedHex = {
      row,
      col,
      distanceKmFromDurban: this.calculateHexDistanceKm(
        { row, col },
        this.landmarks.durban
      ).distanceKm,
      elevationMeters: tile ? tile.elevationMeters : null,
      elevationTier: tile ? tile.elevationTier : null,
      biome: tile ? tile.biome : null
    };
    this.render();
    return this.state.selectedHex;
  }

  setZoom(nextZoom) {
    this.state.zoom = Math.max(0.4, Math.min(3.0, Number(nextZoom) || 1));
    this.map.setViewport(this.state.pan, this.state.zoom);
    this.render();
  }

  setPan(x, y) {
    this.state.pan = { x: Number(x) || 0, y: Number(y) || 0 };
    this.map.setViewport(this.state.pan, this.state.zoom);
    this.render();
  }

  toggleElevationDisplay(enabled) {
    this.state.showElevationMeters =
      typeof enabled === 'boolean' ? enabled : !this.state.showElevationMeters;
    this.map.setShowElevationMeters(this.state.showElevationMeters);
    this.render();
  }

  advanceYear(years = 1) {
    this.state.year = Math.min(this.state.endYear, this.state.year + years);
    this.render();
    return this.state.year;
  }

  render() {
    this.map.render({
      selectedHex: this.state.selectedHex,
      year: this.state.year,
      showElevationMeters: this.state.showElevationMeters,
      pan: this.state.pan,
      zoom: this.state.zoom
    });
  }
}

export function initPortNatalChronicles(containerSelector = '#map-canvas') {
  const container = document.querySelector(containerSelector);
  const app = new PortNatalApp();
  app.map.attach(container);
  app.render();

  if (typeof window !== 'undefined') {
    window.PortNatalApp = app;
  }
  return app;
}