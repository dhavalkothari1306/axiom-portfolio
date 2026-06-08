uniform float uTime;
uniform vec3 uColor;

void main() {
  vec2 uv = gl_FragCoord.xy / vec2(1200.0, 800.0);
  float line = sin((uv.y + uTime * 0.08) * 80.0) * 0.5 + 0.5;
  gl_FragColor = vec4(uColor * line, 0.35);
}
