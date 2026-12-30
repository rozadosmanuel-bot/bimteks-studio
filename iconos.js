/* Íconos BIMTEKS: volúmenes en isométrica con los colores y la luz de los cubos del logo.
   x va hacia la derecha, y hacia la izquierda, z hacia arriba. Se dibuja de atrás hacia adelante. */
const ICONOS = (() => {
  // [cara superior, cara izquierda, cara derecha, borde]
  const COL = {
    petroleo: ["#00859d", "#1fa9c3", "#003b51"],
    naranja:  ["#d69f00", "#ec7900", "#a95107"],
    verde:    ["#8fa81c", "#adbe00", "#2b5515"],
    celeste:  ["#c6e6ee", "#abd9e5", "#8fa9bb"],
    blanco:   ["#ffffff", "#ffffff", "#e9eef0", "#55585c"]
  };
  const DIB = {
    cocinas(d) {
      d.cara([[0,0,5],[10.2,0,5],[10.2,0,13],[0,0,13]], "#eef8fa");
      [["petroleo",0],["petroleo",3.4],["naranja",6.8]].forEach(([c,x]) => {
        d.caja(x,0,0,3.4,3.6,5,c); d.linea([[x+.8,3.6,4.1],[x+2.6,3.6,4.1]], "#fff", 1.6);
      });
      d.caja(-.2,0,5,10.6,4,.7,"blanco");
      d.cara([[1,1,5.7],[4,1,5.7],[4,3,5.7],[1,3,5.7]], "#8fa9bb");
      d.linea([[2.5,.6,5.7],[2.5,.6,7.7],[2.5,1.8,7.7]], "#003b51", 1.8);
      [["celeste",0],["blanco",3.4],["celeste",6.8]].forEach(([c,x]) => {
        d.caja(x,0,9.2,3.4,2,3.8,c); d.linea([[x+.8,2,10],[x+2.6,2,10]], "#003b51", 1.6);
      });
    },
    banos(d) {
      const t = 2.75;
      for (let i=0;i<4;i++) for (let k=0;k<4;k++)
        d.cara([[i*t,0,k*t],[(i+1)*t,0,k*t],[(i+1)*t,0,(k+1)*t],[i*t,0,(k+1)*t]], (i+k)%3 ? "#abd9e5" : "#1fa9c3", "#fff", 1.6);
      d.caja(0,.4,0,11,5.4,4,"blanco");
      d.cara([[1,1.3,4],[10,1.3,4],[10,4.9,4],[1,4.9,4]], "#00859d");
      d.cara([[1,2,3.5],[1,1.3,4],[10,1.3,4],[10,2,3.5]], "#003b51");
      d.linea([[8.6,.3,4.6],[8.6,.3,9.6],[8.6,2.4,9.6]], "#ec7900", 3);
      d.linea([[8,2.4,9.4],[9.2,2.4,9.4]], "#ec7900", 4);
    },
    escaleras(d) {
      for (let i=0;i<5;i++) d.caja(i*2.4,0,0,2.4,6,(5-i)*1.9,"naranja");
      for (let i=0;i<5;i++) d.linea([[i*2.4+1.2,5.6,(5-i)*1.9],[i*2.4+1.2,5.6,(5-i)*1.9+4]], "#003b51", 1.8);
      d.linea([[.2,5.6,14.2],[11,5.6,5.7]], "#00859d", 3.4);
    },
    aberturas(d) {
      d.caja(0,0,0,12,1.4,10.4,"petroleo");
      d.cara([[.9,1.4,.9],[5.8,1.4,.9],[5.8,1.4,9.5],[.9,1.4,9.5]], "#eef8fa");
      d.linea([[1.8,1.4,5],[4.4,1.4,8.4]], "#abd9e5", 2.4);
      d.caja(5.4,1.4,.6,6,.7,9.2,"naranja");
      d.cara([[6.3,2.1,1.5],[10.5,2.1,1.5],[10.5,2.1,8.9],[6.3,2.1,8.9]], "#eef8fa");
      d.linea([[7.2,2.1,4.4],[9.6,2.1,7.8]], "#abd9e5", 2.4);
      d.caja(-.7,0,-1.1,13.4,3,1.1,"blanco");
    },
    presupuesto(d) {
      d.caja(0,0,0,9.4,12.4,1.7,"petroleo");
      d.cara([[1,1,1.7],[8.4,1,1.7],[8.4,3.7,1.7],[1,3.7,1.7]], "#eef8fa");
      d.linea([[4.6,2.4,1.7],[7.6,2.4,1.7]], "#003b51", 2.4);
      for (let j=0;j<4;j++) for (let i=0;i<3;i++)
        d.caja(1+i*2.65,4.7+j*1.85,1.7,2.05,1.3,.7, i===2 ? (j===3 ? "verde" : "naranja") : "blanco");
    },
    cronograma(d) {
      d.caja(0,0,0,13,1,10.6,"blanco");
      for (let i=1;i<5;i++) d.linea([[i*2.6,1,.6],[i*2.6,1,10]], "#c9d6dc", 1);
      d.caja(.9,1,8,4.4,.8,1.4,"petroleo"); d.caja(3.5,1,5.7,4.6,.8,1.4,"naranja");
      d.caja(6.1,1,3.4,3.8,.8,1.4,"verde"); d.caja(8.6,1,1.1,3.6,.8,1.4,"petroleo");
    },
    tablero(d) {
      d.caja(0,0,0,13,1,10.6,"petroleo");
      const f = [["verde","verde","verde","naranja"],["verde","blanco","verde","blanco"],["blanco","naranja","blanco",0]];
      f.forEach((r,j) => r.forEach((c,i) => c && d.caja(.8+i*3,1,7.4-j*3.2,2.3,.45,2.3,c)));
    },
    proyectos(d) {
      const g = "#55585c", w = 2;
      d.linea([[5.8,5.8,9],[5.8,5.8,6.4]], g, w);
      d.linea([[.6,11,3],[.6,11,6.4],[11,.6,6.4],[11,.6,3]], g, w);
      d.linea([[5.8,5.8,6.4],[5.8,5.8,3]], g, w);
      d.caja(9.2,-1.2,0,3.6,3.6,3.6,"celeste"); d.caja(4,4,0,3.6,3.6,3.6,"naranja"); d.caja(-1.2,9.2,0,3.6,3.6,3.6,"verde");
      d.caja(3.6,3.6,8.6,4.4,4.4,4.4,"petroleo");
    },
    seguimiento(d) {
      ["verde","naranja","petroleo","blanco"].forEach((c,k) => {
        const z = k*3.4; d.caja(0,0,z,7.6,7.6,2.9,c);
        const v = k===3 ? "none" : "#fff", b = k===3 ? "#9a9da1" : "none";
        [1,3.2,5.4].forEach(a => {
          d.cara([[a,7.6,z+.8],[a+1.2,7.6,z+.8],[a+1.2,7.6,z+2.1],[a,7.6,z+2.1]], v, b);
          d.cara([[7.6,a,z+.8],[7.6,a+1.2,z+.8],[7.6,a+1.2,z+2.1],[7.6,a,z+2.1]], k===3 ? "none" : "#ffffffb0", b);
        });
      });
    },
    activos(d) {
      d.caja(1,.6,-1,1.4,3.4,1,"petroleo"); d.caja(9.6,.6,-1,1.4,3.4,1,"petroleo");
      d.caja(0,0,0,12,4.6,9.4,"blanco");
      const c = (r,a) => [4.4+r*Math.cos(a),4.6,4.7+r*Math.sin(a)], anillo = r => Array.from({length:48},(_,i)=>c(r,i*Math.PI/24));
      d.cara(anillo(3.7), "#00859d"); d.cara(anillo(3), "#eef8fa");
      for (let p=0;p<3;p++) { const a = p*2*Math.PI/3+.5; d.cara([c(.3,a),c(2.7,a),c(2.7,a+.35),c(2.2,a+.75)], "#003b51"); }
      d.cara(anillo(.7), "#ec7900");
      [1.4,2.5,3.6,4.7].forEach(z => d.linea([[8.9,4.6,z],[11.1,4.6,z]], "#55585c", 1.5));
      d.cara([[8.8,4.6,6.3],[11.2,4.6,6.3],[11.2,4.6,8.5],[8.8,4.6,8.5]], "#adbe00");
      d.linea([[9.3,4.6,7.4],[9.8,4.6,6.9],[10.7,4.6,7.9]], "#2b5515", 1.8);
    },
    pdf(d) {
      d.caja(-.9,.9,-1,13,10,.4,"celeste"); d.caja(0,0,0,13,10,.4,"blanco");
      const z = .4, m = "#003b51";
      d.linea([[2,2,z],[11,2,z],[11,7,z],[2,7,z],[2,2,z]], m, 2.6);
      d.linea([[6.6,2,z],[6.6,4.6,z]], m, 2.6); d.linea([[6.6,6,z],[6.6,7,z]], m, 2.6); 
      d.cara([[2.3,2.3,z],[6.3,2.3,z],[6.3,6.7,z],[2.3,6.7,z]], "#abd9e5");
      d.linea([[2,8.6,z],[11,8.6,z]], "#ec7900", 1.8);
      d.linea([[2,8.1,z],[2,9.1,z]], "#ec7900", 1.8); d.linea([[11,8.1,z],[11,9.1,z]], "#ec7900", 1.8);
      d.linea([[11,8.6,z],[11.35,7.7,2.1]], m, 2.6); d.linea([[11.35,7.7,2.1],[13,3.4,10]], "#ec7900", 6); d.linea([[12.75,4.05,8.8],[13,3.4,10]], "#adbe00", 6);
    },
    expedientes(d) {
      d.caja(0,0,0,9.4,1.3,11.8,"petroleo"); d.caja(0,2.2,0,9.4,1.3,10.8,"naranja"); d.caja(0,4.4,0,9.4,1.3,9.8,"blanco");
      [7.9,6.4].forEach((z,i) => d.linea([[1.2,5.7,z],[i ? 5.6 : 8,5.7,z]], "#8fa9bb", 2));
      d.linea([[2.4,5.7,3],[4.1,5.7,1.4],[7.4,5.7,4.8]], "#7f9500", 4.4);
    }
  };
  // Las apps que todavía no salieron van en los tonos claros de los cubos traslúcidos del logo
  const aclarar = c => {
    if (!/^#\w{6}$/.test(c)) return c;
    return "#" + [1,3,5].map(i => Math.round(parseInt(c.substr(i,2),16)*.5 + 127.5).toString(16).padStart(2,"0")).join("");
  };
  return (nombre, claro) => {
    const p = [], xs = [], ys = [], col = c => claro ? aclarar(c) : c;
    const pt = ([x,y,z]) => { const a = (x-y)*.866, b = (x+y)*.5-z; xs.push(a); ys.push(b); return a.toFixed(2)+","+b.toFixed(2); };
    const d = {
      cara(v, f, b, g) { p.push(`<polygon points="${v.map(pt).join(" ")}" fill="${col(f)}" stroke="${col(b||f)}" stroke-width="${(g||.6)*.13}" stroke-linejoin="round"/>`); },
      linea(v, c, g) { p.push(`<polyline points="${v.map(pt).join(" ")}" fill="none" stroke="${col(c)}" stroke-width="${g*.13}" stroke-linecap="round" stroke-linejoin="round"/>`); },
      caja(x,y,z,a,b,h,c) {
        const [s,i,r,e] = COL[c], X=x+a, Y=y+b, Z=z+h, g = e ? 1.1 : .6;
        d.cara([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]], s, e, g);
        d.cara([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]], i, e, g);
        d.cara([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]], r, e, g);
      }
    };
    (DIB[nombre] || DIB.proyectos)(d);
    const x0=Math.min(...xs), y0=Math.min(...ys), w=Math.max(...xs)-x0, h=Math.max(...ys)-y0, L=Math.max(w,h)*1.06;
    return `<svg viewBox="${(x0-(L-w)/2).toFixed(2)} ${(y0-(L-h)/2).toFixed(2)} ${L.toFixed(2)} ${L.toFixed(2)}" aria-hidden="true">${p.join("")}</svg>`;
  };
})();
