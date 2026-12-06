// Signed distance outside the lower frustum plane is
// orbit * sin(elevation + halfFov) - distance * sin(halfFov).
export function focusFraming(orbit: number, solarRadius: number, preferredDistance: number, verticalFov: number) {
  const halfFov = verticalFov * Math.PI / 360;
  const clearance = solarRadius * 1.08;
  const distance = Math.min(preferredDistance, (orbit - clearance) / Math.sin(halfFov));
  const required = (clearance + distance * Math.sin(halfFov)) / orbit;
  const elevation = Math.max(Math.atan(0.55), Math.asin(Math.min(1, required)) - halfFov);
  return { distance, elevation };
}
