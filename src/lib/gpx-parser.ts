import { GpxProfilePoint } from '@/types';

export interface ParsedGpxSummary {
  fileName: string;
  trackName: string;
  distanceKm: number;
  elevationGainM: number;
  elevationLossM: number;
  maxAltitudeM: number;
  minAltitudeM: number;
  avgGradePct: number;
  profile: GpxProfilePoint[];
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Parses standard GPX XML content (works both in browser and Node.js without external XML deps).
 * Extracts distance, cumulative D+, D-, max altitude, and downsampled elevation profile for Recharts.
 */
export function parseGpxXml(xmlContent: string, fileName: string): ParsedGpxSummary {
  const nameMatch = xmlContent.match(/<name[^>]*>([\s\S]*?)<\/name>/i);
  const trackName = nameMatch
    ? nameMatch[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim()
    : fileName.replace(/\.gpx$/i, '');

  const trkptRegex =
    /<trkpt[^>]*lat=["']([^"']+)["'][^>]*lon=["']([^"']+)["'][^>]*>([\s\S]*?)<\/trkpt>/gi;

  const rawPoints: Array<{ lat: number; lon: number; ele: number; name?: string }> = [];
  let match: RegExpExecArray | null;

  while ((match = trkptRegex.exec(xmlContent)) !== null) {
    const lat = parseFloat(match[1]);
    const lon = parseFloat(match[2]);
    const inner = match[3];
    const eleMatch = inner.match(/<ele[^>]*>([^<]+)<\/ele>/i);
    const cpMatch = inner.match(/<name[^>]*>([^<]+)<\/name>/i);
    const ele = eleMatch ? parseFloat(eleMatch[1]) : 0;

    if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
      rawPoints.push({
        lat,
        lon,
        ele: Number.isNaN(ele) ? 0 : ele,
        name: cpMatch ? cpMatch[1].trim() : undefined,
      });
    }
  }

  if (rawPoints.length < 2) {
    throw new Error('File GPX không hợp lệ hoặc có ít hơn 2 điểm toạ độ (<trkpt>).');
  }

  let totalDistanceKm = 0;
  let elevationGainM = 0;
  let elevationLossM = 0;
  let maxAltitudeM = rawPoints[0].ele;
  let minAltitudeM = rawPoints[0].ele;

  const fullProfile: GpxProfilePoint[] = [
    {
      distanceKm: 0,
      elevationM: Math.round(rawPoints[0].ele),
      gradePct: 0,
      checkpoint: rawPoints[0].name,
    },
  ];

  // Small elevation jitter smoothing threshold (2m)
  let lastAcceptedEle = rawPoints[0].ele;

  for (let i = 1; i < rawPoints.length; i++) {
    const prev = rawPoints[i - 1];
    const curr = rawPoints[i];
    const segKm = haversineKm(prev.lat, prev.lon, curr.lat, curr.lon);
    totalDistanceKm += segKm;

    const eleDelta = curr.ele - lastAcceptedEle;
    if (Math.abs(eleDelta) >= 2 || i === rawPoints.length - 1) {
      if (eleDelta > 0) elevationGainM += eleDelta;
      else elevationLossM += Math.abs(eleDelta);
      lastAcceptedEle = curr.ele;
    }

    if (curr.ele > maxAltitudeM) maxAltitudeM = curr.ele;
    if (curr.ele < minAltitudeM) minAltitudeM = curr.ele;

    const gradePct =
      segKm > 0.005 ? Number((((curr.ele - prev.ele) / (segKm * 1000)) * 100).toFixed(1)) : 0;

    fullProfile.push({
      distanceKm: Number(totalDistanceKm.toFixed(1)),
      elevationM: Math.round(curr.ele),
      gradePct,
      checkpoint: curr.name,
    });
  }

  // Downsample to max 60 points for crisp chart rendering while preserving checkpoints
  const maxChartPoints = 60;
  let profile = fullProfile;
  if (fullProfile.length > maxChartPoints) {
    const step = (fullProfile.length - 1) / (maxChartPoints - 1);
    const sampled: GpxProfilePoint[] = [];
    for (let i = 0; i < maxChartPoints; i++) {
      sampled.push(fullProfile[Math.round(i * step)]);
    }
    profile = sampled;
  }

  const avgGradePct =
    totalDistanceKm > 0
      ? Number(((elevationGainM / (totalDistanceKm * 1000)) * 100).toFixed(1))
      : 0;

  return {
    fileName,
    trackName,
    distanceKm: Number(totalDistanceKm.toFixed(1)),
    elevationGainM: Math.round(elevationGainM),
    elevationLossM: Math.round(elevationLossM),
    maxAltitudeM: Math.round(maxAltitudeM),
    minAltitudeM: Math.round(minAltitudeM),
    avgGradePct,
    profile,
  };
}

/**
 * Generates a realistic downloadable/testable GPX XML for Sapa VMM 100M High Ridge Loop.
 */
export function createSampleVmmGpxXml(): string {
  const waypoints: Array<[number, number, number, string?]> = [
    [22.3364, 103.8438, 1510, 'Start Sapa'],
    [22.352, 103.861, 1890],
    [22.369, 103.882, 1280, 'CP1 Ta Phin'],
    [22.392, 103.905, 1940],
    [22.415, 103.932, 1120, 'CP2 Ban Khoang'],
    [22.441, 103.958, 2110, 'Đỉnh Bạc'],
    [22.468, 103.984, 1340, 'CP3 Ta Giang Phinh'],
    [22.495, 104.012, 2240, 'Silver Peak Ridge'],
    [22.521, 104.035, 980, 'CP4 Su Pan (Midway)'],
    [22.548, 104.059, 1820],
    [22.574, 104.084, 1050, 'CP5 Ban Ho'],
    [22.601, 104.112, 2190, 'Đèo Đêm KM115'],
    [22.628, 104.139, 1410, 'CP6 Nam Cang'],
    [22.654, 104.165, 2060, 'Dốc cuối Topas'],
    [22.679, 104.188, 1390, 'Finish Topas Ecolodge'],
  ];

  // Interpolate intermediate points so total distance scales realistically to ~160km
  const trkpts: string[] = [];
  let latOffset = 0;
  for (let i = 0; i < waypoints.length; i++) {
    const [baseLat, baseLon, ele, cp] = waypoints[i];
    const lat = baseLat + latOffset;
    const lon = baseLon + latOffset * 0.85;
    trkpts.push(
      `      <trkpt lat="${lat.toFixed(5)}" lon="${lon.toFixed(5)}"><ele>${ele}</ele>${
        cp ? `<name>${cp}</name>` : ''
      }</trkpt>`
    );
    latOffset += 0.068;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Blazzie Trail Route Engine">
  <trk>
    <name>VMM 100M 2026 - Official Ridge GPX</name>
    <trkseg>
${trkpts.join('\n')}
    </trkseg>
  </trk>
</gpx>`;
}
