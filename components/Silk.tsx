"use client";

import { useEffect, useRef } from "react";

/*
 * Slow, folded silk drawn on the graphics card. It leans gently towards the pointer.
 * The CSS gradient behind it shows if WebGL isn't available.
 */
const vertex = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const fragment = `
precision highp float;
uniform vec2 size;uniform float t;uniform vec2 mouse;uniform float quiet,wide;
float fold(vec2 p){
  p+=.55*vec2(sin(p.y*1.3+t*.21),cos(p.x*1.1-t*.17));
  p+=.34*vec2(sin(p.y*2.3-t*.16+1.7),cos(p.x*1.9+t*.19+.6));
  p+=.16*vec2(sin(p.y*4.1+t*.23),cos(p.x*3.7-t*.2));
  return sin(p.x*2.1+p.y*1.5)*.6+sin(p.x*1.1-p.y*2.4+1.)*.4;
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  float a=size.x/size.y;
  vec2 p=(uv-.5)*vec2(a,1.)*(a>1.?1.75:2.3);
  p=mat2(.82,-.57,.57,.82)*p+mouse*.16;
  float e=.012,h=fold(p);
  vec3 n=normalize(vec3((h-fold(p+vec2(e,0.)))/e,(h-fold(p+vec2(0.,e)))/e,1.5));
  float light=max(dot(n,normalize(vec3(-.45,.65,.62))),0.);
  float sheen=pow(max(dot(n,normalize(vec3(-.25,.5,.83))),0.),26.);
  float rim=pow(1.-n.z,2.2);
  vec3 deep=vec3(.02,.06,.36),blue=vec3(.09,.24,.9),pale=vec3(.64,.74,1.),coral=vec3(1.,.4,.27);
  vec3 c=mix(deep,blue,smoothstep(.05,.8,light));
  // The footer has words almost everywhere, so its bright patches are softened there.
  // On wide screens they keep their full glow in the empty corner beside the heading.
  float corner=wide*smoothstep(.44,.56,uv.x)*smoothstep(.5,.64,uv.y);
  float glow=1.-quiet*(1.-corner)*.96;
  c=mix(c,pale,smoothstep(.72,1.05,light)*.55*glow);
  float side=smoothstep(.25,.95,uv.x*.75+uv.y*.35);
  c=mix(c,coral,rim*side*smoothstep(-.1,.7,h)*1.25*(.4+.6*glow));
  c+=sheen*vec3(.8,.87,1.)*.5*(.3+.7*side)*glow;
  float calm=1.-smoothstep(.0,.75,length((uv-vec2(.12,.1))*vec2(.8,1.05)));
  c=mix(c,vec3(.04,.12,.6),calm*.72);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;
  gl_FragColor=vec4(c,1.);
}`;

export default function Silk({ quiet = false }: { quiet?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const [size, time, mouse, wide] = [u("size"), u("t"), u("mouse"), u("wide")];
    gl.uniform1f(u("quiet"), quiet ? 1 : 0);

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let clock = 14;
    let last = 0;
    let target = [0, 0];
    const lean = [0, 0];

    const draw = (now: number) => {
      frame = 0;
      // A pause (hidden tab, scrolled away) never makes the silk jump.
      if (!still.matches) clock += Math.min(now - last, 50) / 1000;
      last = now;
      lean[0] += (target[0] - lean[0]) * 0.04;
      lean[1] += (target[1] - lean[1]) * 0.04;
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(time, clock);
      gl.uniform2f(mouse, lean[0], lean[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still.matches) frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(wide, canvas.clientWidth > 860 ? 1 : 0);
      start();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    seen.observe(canvas);
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") target = [e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight];
    };
    addEventListener("pointermove", move, { passive: true });
    still.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      resize.disconnect();
      seen.disconnect();
      removeEventListener("pointermove", move);
      still.removeEventListener("change", start);
    };
  }, [quiet]);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
