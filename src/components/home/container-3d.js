// A real 3D container: geometry, shadows, turning rods, swinging doors. No library.
// The inside picture is projected onto real walls and cartons from the spot where the camera ends,
// so the last 3D frame is the picture itself and the hand-over cannot be seen.
/**
 * @typedef {{ x: number, y: number, w: number }} ShipSpot where the box stands on the ship, in canvas pixels
 * @typedef {{ x: number, y: number, s: number }} PictureSpot centre and scale of the final picture
 */

/**
 * @param {HTMLCanvasElement} cv
 * @param {HTMLImageElement} photo the container interior, already decoded
 * @param {() => boolean} [stopped] true once the scene has been taken down
 * @returns {Promise<{
 *   size: (width: number, height: number, ratio: number) => void,
 *   draw: (t: number, from: ShipSpot, picture: PictureSpot, sway: number) => void,
 * } | null>} null when WebGL2 is not available. Built in slices, so a slow phone keeps scrolling meanwhile.
 */
const breathe = () => new Promise(done => setTimeout(done));
export async function createContainer(cv, photo, stopped = () => false) {
  const gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl)
    return null;
  const PW = 2300, PH = 1294, VX = 1150, VY = 820, PF = 2600, CY = 1.41, CZ = 2.66, LEN = 4.98, OW = 1.175, DW = 1.17, DH = 2.27;
  // ---------- geometry
  const mesh = () => {
    const a = [];
    const V = (p, n, m, o) => a.push(p[0], p[1], p[2], n[0], n[1], n[2], m, o);
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
    const quad = (p, q, r, s, m, o = 1, o2 = o, out) => { let n = nrm(crs(sub(q, p), sub(s, p))); if (out && n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0)
      n = n.map(x => -x); V(p, n, m, o); V(q, n, m, o); V(r, n, m, o2); V(p, n, m, o); V(r, n, m, o2); V(s, n, m, o2); };
    const box = (x0, y0, z0, x1, y1, z1, m, b = .006, o = 1) => {
      b = Math.min(b, (x1 - x0) * .3, (y1 - y0) * .3, (z1 - z0) * .3);
      const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h = [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2];
      const P = (sx, sy, sz, f) => [c[0] + sx * (h[0] - (f === 0 ? 0 : b)), c[1] + sy * (h[1] - (f === 1 ? 0 : b)), c[2] + sz * (h[2] - (f === 2 ? 0 : b))];
      for (const f of [0, 1, 2])
        for (const s of [-1, 1]) {
          const u = (f + 1) % 3, w = (f + 2) % 3, g = (a, b2) => { const t = [0, 0, 0]; t[f] = s; t[u] = a; t[w] = b2; return P(...t, f); };
          const o3 = [0, 0, 0];
          o3[f] = s;
          quad(g(-1, -1), g(1, -1), g(1, 1), g(-1, 1), m, o, o, o3);
        }
      for (const f of [0, 1, 2]) {
        const u = (f + 1) % 3, w = (f + 2) % 3;
        for (const s of [-1, 1])
          for (const t of [-1, 1]) {
            const g = (e, face) => { const q = [0, 0, 0]; q[f] = e; q[u] = s; q[w] = t; return P(...q, face); };
            const o3 = [0, 0, 0];
            o3[u] = s;
            o3[w] = t;
            quad(g(-1, u), g(1, u), g(1, w), g(-1, w), m, o, o, o3);
          }
      }
    };
    const cyl = (x, z, y0, y1, r, m, n = 14) => { for (let i = 0; i < n; i++) {
      const A = i / n * 6.28318, B = (i + 1) / n * 6.28318, a0 = [Math.cos(A), 0, Math.sin(A)], b0 = [Math.cos(B), 0, Math.sin(B)], p = (d, y) => [x + d[0] * r, y, z + d[2] * r];
      V(p(a0, y0), a0, m, 1);
      V(p(b0, y0), b0, m, 1);
      V(p(b0, y1), b0, m, 1);
      V(p(a0, y0), a0, m, 1);
      V(p(b0, y1), b0, m, 1);
      V(p(a0, y1), a0, m, 1);
      V([x, y1, z], [0, 1, 0], m, 1);
      V(p(a0, y1), [0, 1, 0], m, 1);
      V(p(b0, y1), [0, 1, 0], m, 1);
    } };
    const rod = (p, q, r, m) => { const d = nrm(sub(q, p)), u = nrm(crs(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), w = crs(d, u); for (let i = 0; i < 8; i++) {
      const f = t => { const c = Math.cos(t), s = Math.sin(t); return [0, 1, 2].map(k => u[k] * c + w[k] * s); }, n0 = f(i / 8 * 6.28318), n1 = f((i + 1) / 8 * 6.28318), g = (b, n) => [0, 1, 2].map(k => b[k] + n[k] * r);
      V(g(p, n0), n0, m, 1);
      V(g(p, n1), n1, m, 1);
      V(g(q, n1), n1, m, 1);
      V(g(p, n0), n0, m, 1);
      V(g(q, n1), n1, m, 1);
      V(g(q, n0), n0, m, 1);
    } };
    const oval = (c, ax, ra, rb, m) => { const g = t => { const a = Math.cos(t) * ra, b = Math.sin(t) * rb; return ax === 2 ? [c[0] + a, c[1] + b, c[2]] : ax === 0 ? [c[0], c[1] + b, c[2] + a] : [c[0] + a, c[1], c[2] + b]; }; const n = [0, 0, 0]; n[ax] = 1; for (let i = 0; i < 18; i++) {
      V(c, n, m, 1);
      V(g(i / 18 * 6.28318), n, m, 1);
      V(g((i + 1) / 18 * 6.28318), n, m, 1);
    } };
    return { a, quad, box, cyl, rod, oval };
  };
  const up = (g, sx = 1) => {
    const d = new Float32Array(g.a);
    if (sx < 0)
      for (let i = 0; i < d.length; i += 8) {
        d[i] *= -1;
        d[i + 3] *= -1;
      }
    const vao = gl.createVertexArray(), b = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); });
    return { vao, n: d.length / 8 };
  };
  // body: posts, header, sill, rails, ribbed sides, roof, castings, cables, and the picture room inside
  const B = mesh(), E = -LEN - .12;
  for (const s of [-1, 1]) {
    const x = (a, b) => s > 0 ? [a, b] : [-b, -a];
    let [a, b] = x(OW, 1.225);
    B.box(a, -.15, -.12, b, 2.46, .05, 0, .01);
    B.box(a, -.15, E, b, 2.46, E + .12, 0, .01);
    [a, b] = x(1.18, 1.222);
    B.box(a, 2.34, E, b, 2.45, -.1, 0, .01);
    B.box(a, -.15, E, b, 0, -.1, 0, .01);
    for (const y of [-.17, 2.35])
      for (const z of [.062, E + .10]) {
        [a, b] = x(1.045, 1.235);
        B.box(a, y, z - .17, b, y + .125, z, 4, .012);
        B.oval([s * 1.14, y + .062, z + .001], 2, .044, .028, 6);
        B.oval([s * 1.2355, y + .062, z - .085], 0, .05, .028, 6);
      }
    // ribbed side wall
    const g = .07, d = .036;
    let z = -.12;
    const X0 = 1.215, X1 = 1.215 - d;
    while (z > E + .14) {
      const n = [z, z - g, z - g - .034, z - g - .034 - g, z - g - .068 - g], o = [X0, X0, X1, X1, X0];
      for (let i = 0; i < 4; i++) {
        const za = Math.max(n[i], E + .1), zb = Math.max(n[i + 1], E + .1), ao = i === 2 ? .72 : i === 0 ? 1 : .86;
        for (const [y0, y1, m, k] of [[0, .5, .75, 1], [.5, 2.36, 1, .8]])
          B.quad([s * o[i], y0, za], [s * o[i + 1], y0, zb], [s * o[i + 1], y1, zb], [s * o[i], y1, za], 0, ao * m, ao * k, [s, 0, 0]);
      }
      z = n[4];
    }
    // keepers for the rod cams, top and bottom
    for (const r of [.30, .83])
      for (const y of [2.30, -.055])
        B.box(s * (OW - DW * r) - .035, y, .05, s * (OW - DW * r) + .035, y + .05, .085, 1, .005);
    for (const z of [-.03, E + .07])
      B.rod([s * 1.14, 2.46, z], [0, 7.5, E / 2], .011, 7);
  }
  B.box(-OW, 2.28, -.12, OW, 2.46, .045, 0, .012);
  B.box(-OW, -.15, -.12, OW, -.004, .045, 0, .012);
  B.box(-1.2, 2.36, E, 1.2, 2.45, E + .08, 0, .01);
  {
    let z = -.12;
    while (z > E + .05) {
      const y = [2.44, 2.44, 2.42, 2.42, 2.44], n = [z, z - .09, z - .11, z - .2, z - .22];
      for (let i = 0; i < 4; i++)
        B.quad([-1.2, y[i], n[i]], [1.2, y[i], n[i]], [1.2, y[i + 1], Math.max(n[i + 1], E)], [-1.2, y[i + 1], Math.max(n[i + 1], E)], 0, i === 2 ? .75 : 1, undefined, [0, 1, 0]);
      z = n[4];
    }
  }
  B.quad([-1.2, 0, E], [1.2, 0, E], [1.2, 2.4, E], [-1.2, 2.4, E], 0, .8, .8, [0, 0, -1]);
  await breathe();
  const Zb = -LEN, I = 3;
  B.quad([-OW, 0, 0], [-OW, 0, Zb], [-OW, 2.39, Zb], [-OW, 2.39, 0], I);
  B.quad([OW, 0, 0], [OW, 0, Zb], [OW, 2.39, Zb], [OW, 2.39, 0], I);
  B.quad([-OW, 2.39, 0], [OW, 2.39, 0], [OW, 2.39, Zb], [-OW, 2.39, Zb], I);
  B.quad([-OW, 0, Zb], [OW, 0, Zb], [OW, 2.39, Zb], [-OW, 2.39, Zb], I);
  B.quad([-OW, 0, 0], [OW, 0, 0], [OW, 0, Zb], [-OW, 0, Zb], I);
  const crate = (x0, x1, y, z0, z1) => { B.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], I); B.quad([x0, 0, z0], [x1, 0, z0], [x1, y, z0], [x0, y, z0], I); B.quad([x0, 0, z0], [x0, 0, z1], [x0, y, z1], [x0, y, z0], I); B.quad([x1, 0, z0], [x1, 0, z1], [x1, y, z1], [x1, y, z0], I); };
  crate(-OW, -.70, CY - .185, -.10, -2.05);
  crate(.70, OW, CY - .185, -.10, -2.05);
  crate(-.70, .70, CY - .285, -.20, Zb);
  crate(-OW, -.70, CY - .29, -2.05, Zb);
  crate(.70, OW, CY - .29, -2.05, Zb);
  await breathe();
  // one door, hinge on x=0, outside facing +z; the other is its mirror
  const D = mesh();
  {
    const T = .055, f = .075;
    D.box(0, .012, -T, f, DH, 0, 0, .007);
    D.box(DW - f, .012, -T, DW, DH, 0, 0, .007);
    D.box(f, .012, -T, DW - f, .09, 0, 0, .007);
    D.box(f, DH - .08, -T, DW - f, DH, 0, 0, .007);
    const y0 = .09, y1 = DH - .08, n = 5, W = (DW - 2 * f) / n;
    for (let i = 0; i < n; i++) {
      const x = f + i * W, p = [[x, -.008], [x + W * .34, -.008], [x + W * .44, -.042], [x + W * .88, -.042], [x + W, -.008]];
      for (let j = 0; j < 4; j++) {
        const ao = j === 2 ? .66 : j === 0 ? 1 : .8;
        for (const [a, b, m, k] of [[y0, y0 + .35, .8, 1], [y0 + .35, y1 - .22, 1, 1], [y1 - .22, y1, 1, .62]])
          D.quad([p[j][0], a, p[j][1]], [p[j + 1][0], a, p[j + 1][1]], [p[j + 1][0], b, p[j + 1][1]], [p[j][0], b, p[j][1]], 0, ao * m, ao * k, [0, 0, 1]);
      }
    }
    D.quad([.012, .02, -T - .001], [DW - .012, .02, -T - .001], [DW - .012, DH - .01, -T - .001], [.012, DH - .01, -T - .001], 5, 1, 1, [0, 0, -1]);
    for (let i = 1; i < 5; i++)
      D.box(.06, .02 + i * .45, -T - .022, DW - .06, .07 + i * .45, -T, 5, .006);
    // rubber seal round the door
    D.box(-.004, 0, -T - .012, .014, DH + .008, -.012, 2, .003);
    D.box(DW - .012, 0, -T - .012, DW + .004, DH + .008, .004, 2, .003);
    D.box(0, DH - .004, -T - .012, DW, DH + .012, -.008, 2, .003);
    D.box(0, -.002, -T - .012, DW, .014, -.008, 2, .003);
    for (const y of [.16, .78, 1.42, 2.04]) {
      D.box(-.034, y, -.018, .13, y + .105, .016, 4, .006);
      D.cyl(-.012, .018, y - .012, y + .117, .017, 1, 12);
    }
    for (const r of [.30, .83])
      for (const y of [.20, .62, 1.32, 1.72, 2.08]) {
        D.box(DW * r - .046, y, -.002, DW * r + .046, y + .052, .024, 4, .005);
        D.box(DW * r - .028, y + .006, .02, DW * r + .028, y + .046, .072, 4, .006);
      }
    for (const [r, y] of [[.30, 1.03], [.83, .93]])
      D.box(DW * r - (r > .5 ? .40 : -.30), y - .045, -.004, DW * r - (r > .5 ? .33 : -.37), y + .055, .05, 4, .006);
  }
  // rod + cams + handle, spins on its own axis
  const rodM = dir => { const R = mesh(); R.cyl(0, 0, -.02, DH + .02, .0165, 1, 16); for (const y of [-.03, DH - .03])
    R.box(-.032, y, -.02, .032, y + .05, .034, 1, .007); R.cyl(0, 0, -.0, .05, .024, 1, 14); const y = dir > 0 ? 1.03 : .93; R.box(-.03, y - .035, -.024, .03, y + .045, .03, 1, .007); const a = dir > 0 ? [.02, .40] : [-.44, -.02]; R.box(a[0], y - .013, .006, a[1], y + .022, .024, 1, .005); const g = dir > 0 ? [.33, .46] : [-.50, -.37]; R.box(g[0], y - .02, .0, g[1], y + .029, .032, 1, .01); return R; };
  await breathe();
  if (stopped())
    return null;
  const G = { body: up(B), d: [up(D, -1), up(D, 1)], r: [[up(rodM(1), -1), up(rodM(-1), -1)], [up(rodM(1), 1), up(rodM(-1), 1)]] };
  // ---------- shaders
  const VS = `#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 m;uniform mat4 uM,uV,uP,uL;out vec3 L,O,N,LN,Q;out vec4 S;flat out float M;out float A;
void main(){vec4 b=uM*vec4(p,1.);vec4 v=uV*b;L=p;O=b.xyz;N=mat3(uV)*mat3(uM)*n;LN=n;Q=v.xyz;S=uL*b;M=m.x;A=m.y;gl_Position=uP*v;}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 L,O,N,LN,Q;in vec4 S;flat in float M;in float A;uniform sampler2D uT,uN;uniform sampler2DShadow uS;uniform mat4 uV;uniform vec3 uK;uniform float uI,uF,uSeed;out vec4 o;
vec3 sky(vec3 r,float g){float h=r.y;vec3 c=mix(vec3(.045,.10,.24),vec3(.02,.045,.13),clamp(h*1.4,0.,1.));float b=exp(-abs(h-.03)*mix(16.,4.,g));c+=vec3(1.0,.42,.16)*b*(.35+.65*clamp(.5-.7*r.x,0.,1.))*.55;c+=vec3(.30,.48,.85)*smoothstep(.25,1.,h)*.32;return mix(c,vec3(.012,.022,.06),smoothstep(.02,-.25,h));}
float sh(){vec3 q=S.xyz/S.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 1.;q.z-=.0016;float t=1./1536.,r=0.;for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;r+=texture(uS,vec3(q.xy+d*t*.9,q.z));}return r*.25;}
void main(){int m=int(M+.5);
 if(m==3){float z=${CZ.toFixed(2)}-O.z;vec2 t=vec2(${VX}.+${PF}.*O.x/z,${VY}.-${PF}.*(O.y-${CY})/z)/vec2(${PW}.,${PH}.);vec3 q=texture(uT,clamp(t,.002,.998)).rgb;float e=smoothstep(.955,.995,t.y);
  if(e>0.){float al2=abs(LN.x)>.6?O.z:O.x,cw=.55,ch=.40;vec2 g=vec2(al2/cw,(O.y+.02)/ch),f=fract(g);vec2 pt=(vec2(962.,1088.)+vec2(f.x,1.-f.y)*vec2(160.,150.))/vec2(2300.,1294.);vec3 w=textureLod(uT,pt,1.).rgb;float ln=min(min(f.x,1.-f.x)*cw,min(f.y,1.-f.y)*ch);w*=mix(.12,1.,smoothstep(.002,.016,ln))*(.62+.5*f.y)*(.55+.45*clamp(O.y,0.,1.));if(abs(LN.y)>.6)w*=.35;if(abs(LN.x)>.6)w*=.6;q=mix(q,w,e);}
  o=vec4(q*uI,1.)*uF;return;}
 if(m==6){o=vec4(.012,.018,.035,1.)*uF;return;}
 vec3 a=abs(LN);vec2 u=a.x>.6?L.zy:a.y>.6?L.xz:L.xy;u+=uSeed;vec3 n1=texture(uN,u*.55).rgb,n2=texture(uN,u*vec2(2.3,.35)).rgb,n3=texture(uN,u*3.7).rgb;
 vec3 n=normalize(N);if(dot(n,Q)>0.)n=-n;vec3 v=normalize(-Q);n=normalize(n+(n3-.5)*(m==1?.10:.055));
 vec3 c;float ro=.42,me=0.;
 if(m==0){c=vec3(.006,.045,.27)*(.60+.66*n1.r);float st=smoothstep(.46,.80,n2.g)*.62;c=mix(c,vec3(.010,.026,.105),st);float sc=smoothstep(.66,.78,n3.r*.5+n2.r*.5)*.30;c=mix(c,vec3(.06,.12,.33),sc);float ru=smoothstep(.735,.82,n1.g*.60+n3.b*.40)*.9+.5*smoothstep(.74,.86,n2.b)*smoothstep(.45,.6,n1.g);ru=min(ru,1.);c=mix(c,vec3(.060,.024,.012),ru*.85);ro=mix(.38+.24*n1.b,.92,ru);}
 else if(m==1){c=vec3(.34,.37,.42)*(.55+.6*n2.r);float ru=smoothstep(.70,.80,n1.b*.5+n3.g*.5);c=mix(c,vec3(.24,.10,.05),ru*.8);ro=.30+.25*n1.r;me=.85*(1.-ru);}
 else if(m==2){c=vec3(.012,.014,.02);ro=.7;}
 else if(m==4){c=vec3(.055,.095,.23)*(.6+.7*n1.r);float ru=smoothstep(.66,.78,n1.b*.5+n3.r*.5);c=mix(c,vec3(.19,.075,.035),ru*.8);ro=.5;me=.3;}
 else if(m==5){c=vec3(.014,.042,.135)*(.55+.75*n1.r);c=mix(c,vec3(.02,.03,.07),smoothstep(.5,.8,n2.g)*.6);ro=.5;}
 else{c=vec3(.10,.12,.16);ro=.4;me=.7;}
 vec3 f0=mix(vec3(.045),c,me),df=c*(1.-me);vec3 k=normalize(uK),h=normalize(k+v);float nl=max(dot(n,k),0.),nv=max(dot(n,v),.02),nh=max(dot(n,h),0.),s=nl>0.?sh():0.;
 float al=ro*ro,dd=nh*nh*(al*al-1.)+1.,D=al*al/(3.14159*dd*dd),vis=.25/mix(nl*nv,1.,al*.5+.12);vec3 fr=f0+(1.-f0)*pow(1.-max(dot(h,v),0.),5.);
 vec3 col=(df+fr*D*vis)*nl*s*vec3(1.95,1.95,2.0)*mix(.7,1.,A);
 col+=df*A*(mix(vec3(.03,.045,.10),vec3(.20,.29,.55),n.y*.5+.5)+vec3(1.5,.62,.24)*pow(max(-n.x*.92+n.z*.1,0.),1.5)*.85);
 vec3 r=reflect(-v,n);vec3 fe=f0+(max(vec3(1.-ro),f0)-f0)*pow(1.-nv,5.);col+=fe*sky(r,ro)*(me>.5?2.0:1.15)*A;
 vec3 lp=(uV*vec4(0.,2.0,-1.1,1.)).xyz-Q;float d2=dot(lp,lp);lp=normalize(lp);float w=max(dot(n,lp),0.);float inside=m==5?1.:smoothstep(.02,-.10,O.z)+.25;col+=(df+f0*pow(max(dot(n,normalize(lp+v)),0.),40.)*3.)*w*vec3(.45,.85,2.0)*uI*uI*inside*4.2/(1.+d2);
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);o=vec4(pow(col,vec3(1./2.2)),1.)*uF;}`;
  const DV = `#version 300 es
layout(location=0)in vec3 p;uniform mat4 uM,uL;void main(){gl_Position=uL*uM*vec4(p,1.);}`, DF = `#version 300 es
precision mediump float;void main(){}`;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
    const q = gl.createShader(t);
    gl.shaderSource(q, s);
    gl.compileShader(q);
    gl.attachShader(p, q);
  } gl.linkProgram(p); return p; };
  const uniforms = p => { const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const a = gl.getActiveUniform(p, i);
    u[a.name] = gl.getUniformLocation(p, a.name);
  } return { p, u }; };
  await breathe();
  const mainP = prog(VS, FS), depP = prog(DV, DF);
  // let the driver compile in the background; asking for the result early would block the page
  const par = gl.getExtension('KHR_parallel_shader_compile');
  if (par)
    for (let i = 0; i < 300 && !stopped() && !(gl.getProgramParameter(mainP, par.COMPLETION_STATUS_KHR) && gl.getProgramParameter(depP, par.COMPLETION_STATUS_KHR)); i++)
      await new Promise(done => setTimeout(done, 16));
  if (stopped() || !gl.getProgramParameter(mainP, gl.LINK_STATUS) || !gl.getProgramParameter(depP, gl.LINK_STATUS))
    return null;
  const main = uniforms(mainP), dep = uniforms(depP);
  await breathe();
  // textures: the picture, tiling noise, shadow map
  const tex = (unit, set) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); set(); return t; };
  tex(0, () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, photo); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); });
  await breathe();
  const N = 256, d = new Uint8Array(N * N * 4);
  {
    let s = 11;
    const R = () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
    for (let c = 0; c < 4; c++) {
      const f = new Float32Array(N * N);
      await breathe();
      for (const [g, a] of [[4, 1], [8, .7], [16, .5], [32, .36], [64, .26], [128, .16]]) {
        const L = Array.from({ length: g * g }, R);
        for (let y = 0; y < N; y++)
          for (let x = 0; x < N; x++) {
            const X = x * g / N, Y = y * g / N, i = X | 0, j = Y | 0, e = t => t * t * (3 - 2 * t), u = e(X - i), w = e(Y - j), q = (a, b) => L[(b % g) * g + a % g];
            f[y * N + x] += a * ((q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w);
          }
      }
      let lo = 9, hi = -9;
      for (const v of f) {
        if (v < lo)
          lo = v;
        if (v > hi)
          hi = v;
      }
      for (let i = 0; i < N * N; i++)
        d[i * 4 + c] = (f[i] - lo) / (hi - lo) * 255;
    }
  }
  if (stopped())
    return null;
  tex(1, () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  });
  const SM = 1536, st = tex(2, () => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SM, SM, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); }), fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, st, 0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  // ---------- maths
  const mul = (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      r[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3]; return r; }, T = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]), RY = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }, RX = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }, ID = T(0, 0, 0);
  const k = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a))), es = t => t * t * (3 - 2 * t), ss = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  let W = 1, H = 1, shk = '';
  const size = (w, h, d) => { W = w; H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); };
  // t 0..1 = whole shot. from = where the box stands on the ship; pic = where the final picture sits on screen
  const draw = (t, from, pic, sway) => {
    const F = PF * pic.s, cx = pic.x, cy = pic.y + (VY - PH / 2) * pic.s;
    const Zm = Math.max(F * 2.62 / (.60 * H), F * 3.1 / (.92 * W)), Z0 = F * 2.44 / from.w, a = ss(k(t, 0, .42)), b = ss(k(t, .62, 1));
    const z = b > 0 ? Zm * Math.pow(CZ / Zm, b) : Z0 * Math.pow(Zm / Z0, 1 - Math.pow(1 - a, 1.0)), fr = k(1 / z, 1 / Z0, 1 / Zm);
    let sx = mix(from.x, W * .5, fr), sy = mix(from.y, H * .54, fr), X = (sx - cx) * z / F, Y = -(sy - cy) * z / F;
    if (b > 0) {
      const g = (Zm - z) / (Zm - CZ);
      X = mix((W * .5 - cx) * Zm / F, 0, g);
      Y = mix(-(H * .54 - cy) * Zm / F, 1.2 - CY, g);
    }
    const yaw = (mix(.78, .56, es(k(t, 0, .5))) - .14 * es(k(t, .45, .7)) + sway * .10) * (1 - ss(k(t, .60, .95))), pit = (.05 + .02 * Math.sin(t * 9)) * (1 - b);
    const V = mul(T(X, Y, -z), mul(RX(pit), mul(RY(yaw), T(0, -1.2, 0)))), n = Math.max(.12, z * .12), f = z + 14;
    const P = new Float32Array([2 * F / W, 0, 0, 0, 0, 2 * F / H, 0, 0, -(2 * cx / W - 1), -(1 - 2 * cy / H), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]);
    // light stays with the world, so shine slides over the ribs while the box turns
    const kv = [-.22, .60, .77], c = Math.cos(yaw), s = Math.sin(yaw), kl = [c * kv[0] - s * kv[2], kv[1], s * kv[0] + c * kv[2]], nz = kl, ux = (() => { const l = Math.hypot(nz[2], nz[0]); return [nz[2] / l, 0, -nz[0] / l]; })(), uy = [nz[1] * ux[2] - nz[2] * ux[1], nz[2] * ux[0] - nz[0] * ux[2], nz[0] * ux[1] - nz[1] * ux[0]], ct = [0, 1.15, -.6], r = 3.0, dt = v => v[0] * ct[0] + v[1] * ct[1] + v[2] * ct[2];
    const Lm = new Float32Array([ux[0] / r, uy[0] / r, -nz[0] / 8, 0, ux[1] / r, uy[1] / r, -nz[1] / 8, 0, ux[2] / r, uy[2] / r, -nz[2] / 8, 0, -dt(ux) / r, -dt(uy) / r, dt(nz) / 8, 1]);
    const turn = [es(k(t, .33, .43)), es(k(t, .36, .46))], op = [ss(k(t, .47, .84)) * 2.12, ss(k(t, .42, .80)) * 2.06];
    const list = [[G.body, ID]];
    for (const i of [0, 1]) {
      const sg = i ? -1 : 1; /* i0 = right leaf */
      const dm = mul(T(sg * OW, 0, .02), RY(sg * op[i]));
      list.push([G.d[i], dm]);
      [.30, .83].forEach((q, j) => list.push([G.r[i][j], mul(dm, mul(T(-sg * DW * q, 0, .048), RY(sg * (j ? -1 : 1) * turn[i] * 1.15)))]));
    }
    const glow = mix(.30, 1, es(k(t, .44, .72)));
    // the shadow is only redrawn when the light or a door has moved
    const sk = [yaw, ...turn, ...op].map(v => v.toFixed(3)).join();
    gl.enable(gl.DEPTH_TEST);
    if (sk !== shk) {
      shk = sk;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.viewport(0, 0, SM, SM);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(dep.p);
      gl.uniformMatrix4fv(dep.u.uL, false, Lm);
      for (const [g, m] of list) {
        gl.uniformMatrix4fv(dep.u.uM, false, m);
        gl.bindVertexArray(g.vao);
        gl.drawArrays(gl.TRIANGLES, 0, g.n);
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(main.p);
    const u = main.u;
    gl.uniform1i(u.uT, 0);
    gl.uniform1i(u.uN, 1);
    gl.uniform1i(u.uS, 2);
    gl.uniformMatrix4fv(u.uV, false, V);
    gl.uniformMatrix4fv(u.uP, false, P);
    gl.uniformMatrix4fv(u.uL, false, Lm);
    gl.uniform3f(u.uK, ...kv);
    gl.uniform1f(u.uI, glow);
    gl.uniform1f(u.uF, k(t, 0, .05));
    // nearest first, so covered pixels are never painted
    for (let i = list.length; i--;) {
      const [g, m] = list[i];
      gl.uniformMatrix4fv(u.uM, false, m);
      gl.uniform1f(u.uSeed, i * .37);
      gl.bindVertexArray(g.vao);
      gl.drawArrays(gl.TRIANGLES, 0, g.n);
    }
  };
  return { size, draw };
}
