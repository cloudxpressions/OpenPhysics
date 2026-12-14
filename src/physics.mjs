// Pure physics models. Angles are radians internally; all other quantities use SI.
export const rad = degrees => degrees * Math.PI / 180;
export const deg = radians => radians * 180 / Math.PI;
export function refraction(n1, n2, incidenceDegrees, vacuumWavelength = 550e-9) {
  if (![n1,n2,incidenceDegrees,vacuumWavelength].every(Number.isFinite) || n1 <= 0 || n2 <= 0 || incidenceDegrees < 0 || incidenceDegrees > 90 || vacuumWavelength <= 0) throw new RangeError('Invalid optical parameters');
  const i = rad(incidenceDegrees);
  const ratio = n1 * Math.sin(i) / n2;
  const tir = ratio > 1 + 1e-12;
  return {i, r: tir ? null : Math.asin(Math.min(1, ratio)), tir,
    critical: n1 > n2 ? Math.asin(n2/n1) : null,
    wavelength1: vacuumWavelength/n1, wavelength2: vacuumWavelength/n2};
}
export function projectile(speed, angleDegrees, gravity = 9.81, time = 0) {
  if (![speed,angleDegrees,gravity,time].every(Number.isFinite) || speed < 0 || angleDegrees < 0 || angleDegrees > 90 || gravity <= 0) throw new RangeError('Invalid projectile parameters');
  const a=rad(angleDegrees), vx=speed*Math.cos(a), vy=speed*Math.sin(a);
  const flight=2*vy/gravity, t=Math.max(0,Math.min(time,flight));
  return {x:vx*t,y:Math.max(0,vy*t-gravity*t*t/2),vx,vy:vy-gravity*t,
    flight,range:vx*flight,height:vy*vy/(2*gravity)};
}
export function pendulum(length, amplitudeDegrees, gravity = 9.81, time = 0) {
  if (![length,amplitudeDegrees,gravity,time].every(Number.isFinite) || length <= 0 || gravity <= 0 || Math.abs(amplitudeDegrees)>15) throw new RangeError('Invalid small-angle pendulum parameters');
  const omega=Math.sqrt(gravity/length), a=rad(amplitudeDegrees);
  const angle=a*Math.cos(omega*time);
  return {angle, angularVelocity:-a*omega*Math.sin(omega*time), period:2*Math.PI/omega,
    x:length*Math.sin(angle), y:length*Math.cos(angle)};
}
