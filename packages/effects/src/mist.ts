// Advect the noise away from a source just beyond the upper right corner.
// Warp both coordinates so the flow has neither a radial seam nor concentric rings.
export const mistFragment = `
precision highp sampler3D;
uniform sampler3D volume;
uniform vec3 ice, blue, violet, cursor;
uniform float clockTime, aspect, intensity, night, progress, compact;
varying vec2 coord;

float noiseAt(vec3 p) {
  vec3 f = fract(p);
  return texture(volume, (floor(p) + f*f*(3.-2.*f) + .5) / 32.).r - .5;
}
float mist(vec3 p) {
  float value = noiseAt(p);
  p = vec3(p.y + p.z, p.x - p.z, p.y - p.x + p.z) * 1.43 + 3.2;
  value += .52*noiseAt(p);
  p = vec3(p.z - p.x, p.z + p.y, p.x + p.y - p.z) * 1.46 + 6.7;
  value += .24*noiseAt(p);
  if (compact < .5) value += .11*noiseAt(p*2.1);
  return value;
}
void main() {
  vec2 uv = vec2(coord.x,1.-coord.y);
  float t = clockTime;
  float scale = clamp(aspect,.72,1.65);
  vec2 delta = (uv - .5 - cursor.xy) * vec2(aspect,1.);
  float focus = cursor.z * exp(-dot(delta,delta)*9.);
  vec2 uvFlow = uv + cursor.xy*.022 + vec2(-delta.y,delta.x)*focus*.44;
  vec2 ray = vec2((uvFlow.x-1.035)*scale, uvFlow.y+.034);
  float radius = length(ray);
  float bearing = (ray.x + ray.y)/(radius+.16);
  float eddy = noiseAt(vec3(ray*2.15 + 4.7, t*.083));
  float drift = noiseAt(vec3(bearing*2.05, 3.3, 7.8+t*.064));
  float lateral = bearing*2.29 + eddy*.46 + ray.y*.83;
  float travel = radius*(2.85+.82*drift) - t*.205 + progress*.32 + eddy*.48;
  vec3 p = vec3(lateral + 6.3, travel + 9.1, 1.48 + t*.044);
  vec2 curl = vec2(mist(p*.79), mist(p*.84 + vec3(5.7,3.1,7.2)));
  p.xy += curl*.95;
  vec2 fold = vec2(mist(p+vec3(2.2,7.8,1.7)), mist(p*1.09+vec3(6.,2.,5.)));
  p.xy += fold*.62;
  float density = mist(p*1.49);
  float veil = smoothstep(-.31,.38,density + .32*fold.x);
  float depth = smoothstep(-.48,.49,fold.y - curl.x*.54);
  float vapor = smoothstep(-.19,.44,density + fold.x*.36 + curl.y*.26);
  float clarity = 1. - smoothstep(.01,.6,abs(density-.19));
  vec3 pigment = mix(violet, ice, smoothstep(-.46,.47,curl.x + fold.y*.39));
  pigment = mix(pigment, blue, .58*depth);
  vec3 light = mix(vec3(.99,1.,1.),mix(ice,vec3(1.),.52),night);
  vec3 color = mix(pigment, light, vapor*.74 + clarity*.12 + focus*.12);
  color *= mix(1., .64 + .26*veil, night);
  float alpha = (.14 + .51*depth + .38*veil) * (.75 + .25*clarity);
  float extent = radius + .29*curl.y + .17*fold.x;
  alpha *= 1. - .86*smoothstep(.22,1.66,extent);
  alpha *= 1. - smoothstep(.05,.94,extent - min(t*.57,2.1));
  alpha *= intensity * (1.-smoothstep(.38,1.,progress));
  gl_FragColor = vec4(color, clamp(alpha,0.,1.));
}`
