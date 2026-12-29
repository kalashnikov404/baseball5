/** Pelota de metal líquido trazada por píxel: dos cascarones que se separan y dejan ver el interior. */
const FRAGMENTO = /* glsl */ `precision highp float;uniform vec2 res;uniform float t,o,sp,tl,un;
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    vec3 env(vec3 r){vec3 c=mix(vec3(.20,.05,.24),vec3(.62,.50,.72),smoothstep(-.9,.9,r.y));
      c+=vec3(.95,.88,1.02)*smoothstep(.32,.5,r.y)*smoothstep(.93,.72,r.y);
      c-=vec3(.42,.36,.42)*smoothstep(.12,.0,abs(r.y-.13));
      c+=vec3(1.5,.62,.10)*smoothstep(.25,.95,r.x)*smoothstep(-.75,-.1,r.y)*smoothstep(.5,.0,r.y);
      c+=vec3(1.3,.20,.42)*smoothstep(.25,.95,-r.x)*smoothstep(-.8,-.2,r.y)*smoothstep(.45,-.05,r.y);
      c+=vec3(.95,.8,.98)*smoothstep(-.62,-.7,r.y)*smoothstep(-.93,-.8,r.y);return c;}
    vec4 scene(vec2 p){vec4 best=vec4(0.);float bt=1e5;
      for(int i=0;i<2;i++){float s=i==0?-1.:1.;float a=-s*o*.66;vec3 ro=vec3(p,4.)-vec3(s*o*1.24,0.,0.),rd=vec3(0.,0.,-1.);
        ro.xz=rot(a)*ro.xz;rd.xz=rot(a)*rd.xz;
        float b=dot(ro,rd),c=dot(ro,ro)-1.,d=b*b-c;if(d<0.)continue;float h=-b-sqrt(d);vec3 q=ro+rd*h;int kind=0;
        if(q.x*s<0.){if(abs(rd.x)<1e-4)continue;h=-ro.x/rd.x;q=ro+rd*h;float r=length(q);if(r>1.||h<0.)continue;kind=1;
          if(r<.80){float c2=dot(ro,ro)-.64,d2=b*b-c2;if(d2<0.)continue;h=-b+sqrt(d2);q=ro+rd*h;kind=2;}}
        if(h>=bt)continue;bt=h;vec3 col;
        if(kind==0){vec3 n=q,w=q;w.xz=rot(sp)*w.xz;w.yz=rot(tl)*w.yz;
          n+=.05*vec3(sin(w.y*5.+t*.7),sin(w.x*4.+t*.5+1.),sin(w.z*5.-t*.6))*(.7+.3*o);
          float f=w.z-1.05*(w.x*w.x-w.y*w.y);vec3 g=vec3(-2.1*w.x,2.1*w.y,1.);g-=w*dot(g,w);float sd=f/max(length(g),.4);
          float groove=smoothstep(.030,.006,abs(sd));n+=normalize(g+1e-4)*sign(sd)*smoothstep(.075,.0,abs(sd))*.55;
          float an=atan(w.y,w.x);float st=smoothstep(.25,.6,sin(an*52.))*smoothstep(.038,.046,abs(sd))*smoothstep(.098,.088,abs(sd));
          n=normalize(n);vec3 r=reflect(rd,n);r.xz=rot(-a)*r.xz;col=env(r);float fr=pow(1.-max(dot(-rd,n),0.),3.);col=mix(col*vec3(.86,.82,.92),vec3(1.1,.92,1.05),fr*.55);
          col=mix(col,vec3(.24,.05,.18),groove*.85);col=mix(col,vec3(1.,.62,.16),st*.95);
          float lip=smoothstep(.05,.0,abs(q.x))*smoothstep(.02,.12,o);col+=vec3(1.,.75,.4)*lip*.7;}
        else if(kind==1){float r=length(q);float k=(r-.80)/.20;col=mix(vec3(1.,.72,.24),vec3(.93,.36,.12),k);col*=.88+.12*sin(k*34.);col+=vec3(1.,.95,.85)*smoothstep(.90,.99,k)*.8;col*=.86+.3*q.y;}
        else{float k=-q.x*s*-1./.8;k=abs(q.x)/.8;float ring=.5+.5*sin(k*58.-t*1.2);col=mix(vec3(1.,.66,.30),vec3(.62,.07,.33),smoothstep(.05,.95,k));col+=vec3(.5,.28,.16)*smoothstep(.82,1.,ring)*(1.-k);col+=vec3(1.,.8,.5)*pow(k,9.)*.9;col*=.78+.32*q.y+.2;}
        best=vec4(kind==0?1.-exp(-max(col,0.)*1.45):col,1.);}
      return best;}
    void main(){vec4 a=vec4(0.);for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 q=gl_FragCoord.xy+vec2(float(i),float(j))*.5-.25;a+=scene((q-res*vec2(.5,.475))/un);}
      a*=.25;gl_FragColor=vec4(min(a.rgb,vec3(a.a)),a.a);}`

const UNIFORMES = ['res', 't', 'o', 'sp', 'tl', 'un'] as const
export interface EstadoPelota { tiempo: number; apertura: number; giro: number; inclinacion: number }

export function crearPelota(cv: HTMLCanvasElement) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const compilar = (tipo: number, fuente: string) => {
    const s = gl.createShader(tipo)!
    gl.shaderSource(s, fuente); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'No se pudo compilar el shader')
    return s
  }
  const pr = gl.createProgram()
  gl.attachShader(pr, compilar(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'))
  gl.attachShader(pr, compilar(gl.FRAGMENT_SHADER, FRAGMENTO))
  gl.linkProgram(pr); gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const l = gl.getAttribLocation(pr, 'p')
  gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(UNIFORMES.map((n) => [n, gl.getUniformLocation(pr, n)])) as Record<(typeof UNIFORMES)[number], WebGLUniformLocation | null>

  return {
    dibujar(e: EstadoPelota) {
      const D = Math.min(devicePixelRatio || 1, 1.5), W = Math.floor(cv.clientWidth * D), H = Math.floor(cv.clientHeight * D)
      if (!W || !H) return
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H) }
      gl.uniform2f(u.res, W, H)
      gl.uniform1f(u.t, e.tiempo); gl.uniform1f(u.o, e.apertura); gl.uniform1f(u.sp, e.giro); gl.uniform1f(u.tl, e.inclinacion)
      gl.uniform1f(u.un, Math.min(H * 0.285, W * (W < H * 0.8 ? 0.21 : 0.185)))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    liberar() { gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}
