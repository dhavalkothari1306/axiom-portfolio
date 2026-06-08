varying float vAlpha;
varying float vSize;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float dist = length(uv) * 2.0;
  float alpha = 1.0 - smoothstep(0.5, 1.0, dist);

  vec3 color = vec3(0.0, 0.898, 0.627);

  gl_FragColor = vec4(color, alpha * vAlpha);
  if (gl_FragColor.a < 0.01) discard;
}
