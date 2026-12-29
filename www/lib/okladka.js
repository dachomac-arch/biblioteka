/* Wycinanie okładki ze zdjęcia: wykrycie czterech krawędzi, wyprostowanie perspektywy, delikatna poprawa światła. Działa w telefonie, bez internetu. */
(function(root){
// zwraca narożniki [lg, pg, pd, ld] w ułamkach obrazu oraz pewność każdej krawędzi (góra, prawo, dół, lewo)
function detectQuad(d,W,H){
 const px=(x,y,c)=>d[((y*W+x)<<2)+c];
 // suma pikseli do szybkich średnich z okienek
 const S=[0,1,2].map(()=>new Float64Array((W+1)*(H+1)));
 for(let c=0;c<3;c++)for(let y=0;y<H;y++){let r=0;for(let x=0;x<W;x++){r+=px(x,y,c);S[c][(y+1)*(W+1)+x+1]=S[c][y*(W+1)+x+1]+r}}
 const mean=(x0,y0,x1,y1,c)=>{x0=Math.max(0,Math.min(W-1,x0));x1=Math.max(x0+1,Math.min(W,x1));y0=Math.max(0,Math.min(H-1,y0));y1=Math.max(y0+1,Math.min(H,y1));const s=S[c],w=W+1;return(s[y1*w+x1]-s[y0*w+x1]-s[y1*w+x0]+s[y0*w+x0])/((x1-x0)*(y1-y0))};
 function side(name,ctx){
  const vert=name==="l"||name==="r",L=vert?H:W,B=vert?W:H,N=44,max=Math.round(B*(vert?.24:.17)),g=3;
  // D[i][p]: różnica koloru po obu stronach krawędzi w odległości p od brzegu, dla próbki i
  const D=[];for(let i=0;i<N;i++){const a=Math.round(L*(.07+.86*i/(N-1))),row=new Float32Array(max+1);
   for(let p=2;p<=max;p++){let s=0;for(let c=0;c<3;c++){let o,n;
     if(name==="l"){o=mean(p-g,a-2,p,a+3,c);n=mean(p,a-2,p+g,a+3,c)}
     else if(name==="r"){o=mean(W-p,a-2,W-p+g,a+3,c);n=mean(W-p-g,a-2,W-p,a+3,c)}
     else if(name==="t"){o=mean(a-2,p-g,a+3,p,c);n=mean(a-2,p,a+3,p+g,c)}
     else{o=mean(a-2,H-p,a+3,H-p+g,c);n=mean(a-2,H-p-g,a+3,H-p,c)}
     s+=Math.abs(o-n)}row[p]=Math.min(1,s/75)}
   D.push(row)}
  const cand=[];const slope=Math.round(B*.13);
  for(let p0=2;p0<=max;p0++)for(let p1=Math.max(2,p0-slope);p1<=Math.min(max,p0+slope);p1++){if(ctx&&Math.abs((p1-p0)-ctx.exp)>ctx.tol)continue;let sum=0,hit=0;
   for(let i=0;i<N;i++){const t=.07+.86*i/(N-1),q=p0+(p1-p0)*t,k=Math.floor(q),f=q-k;const v=D[i][k]*(1-f)+(D[i][Math.min(max,k+1)]||0)*f;sum+=v;if(v>.24)hit++}
   const sc=.45*sum/N+.55*hit/N;if(sc>.3)cand.push([sc,p0,p1])}
  if(ctx&&!ctx.bg.length)return{c:0,p0:0,p1:0};
  if(ctx){ // za krawędzią ma być to samo tło, co po bokach książki
   for(const x of cand){const m=[];let ok=0,n=0;for(let i=1;i<14;i++){const f=i/14,xx=Math.round(ctx.xl+(ctx.xr-ctx.xl)*f),pp=Math.max(3,Math.round(x[1]+(x[2]-x[1])*xx/W));const o=[0,1,2].map(c=>name==="t"?mean(xx-4,0,xx+5,pp-1,c):mean(xx-4,H-pp+1,xx+5,H,c));
      const q=[0,1,2].map(c=>name==="t"?mean(xx-4,pp+2,xx+5,pp+9,c):mean(xx-4,H-pp-9,xx+5,H-pp-2,c));const D3=(u,v)=>{const a=(u[0]+u[1]+u[2])/3+12,b=(v[0]+v[1]+v[2])/3+12;return Math.abs(a-b)*.5+90*(Math.abs(u[0]/a-v[0]/b)+Math.abs(u[1]/a-v[1]/b)+Math.abs(u[2]/a-v[2]/b))};
      const db=Math.min(...ctx.bg.map(g=>D3(o,g))),dq=D3(o,q);n++;if(db<34&&db<dq+6)ok++}
    x[0]*=.25+.75*Math.min(1,ok/n/.8)}}
  if(!cand.length)return{c:0,p0:0,p1:0};
  cand.sort((a,b)=>b[0]-a[0]);const best=cand[0][0];
  // najbardziej zewnętrzna z dobrych linii: ramki i napisy na okładce leżą głębiej
  const near=cand.filter(x=>x[0]>=Math.max(best*.8,.42+(ctx?2.6*(x[1]+x[2])/2/B:0)));if(!near.length)return{c:best,p0:0,p1:0};
  let out=near.reduce((m,x)=>x[1]+x[2]<m[1]+m[2]?x:m,near[0]);
  const loc=near.filter(x=>Math.abs(x[1]-out[1])<=B*.03&&Math.abs(x[2]-out[2])<=B*.03);out=loc.reduce((m,x)=>x[0]>m[0]?x:m,out);
  return{c:out[0],p0:out[1],p1:out[2]}}
 const l=side("l"),r=side("r");
 const bgOf=top=>{const o=[],y0=top?0:Math.round(H*.72),y1=top?Math.round(H*.28):H;for(const k of [0,1])for(const [e,nm] of [[l,"l"],[r,"r"]]){const a=Math.round(y0+(y1-y0)*k/2),b2=Math.round(y0+(y1-y0)*(k+1)/2),pp=Math.floor(e.p0+(e.p1-e.p0)*(a+b2)/2/H)-2;if(pp<3)continue;o.push([0,1,2].map(c=>nm==="l"?mean(0,a,pp,b2,c):mean(W-pp,a,W,b2,c)))}return o};
 const both=l.p0&&r.p0,tl=(l.p1-l.p0)/H,tr=-(r.p1-r.p0)/H,tilt=both?(tl+tr)/2:l.p0?tl:r.p0?tr:0;
 const cx=top=>({bg:bgOf(top),xl:l.p0,xr:W-r.p0,exp:(top?-1:1)*tilt*W,tol:W*.045});
 const t=side("t",cx(true)),b=side("b",cx(false));
 const ins=.7; // odrobina do środka, żeby nie zostawał cień stołu
 const LX=[[l.p0?l.p0+ins:0,0],[l.p1?l.p1+ins:0,H]],RX=[[W-(r.p0?r.p0+ins:0),0],[W-(r.p1?r.p1+ins:0),H]],TX=[[0,t.p0?t.p0+ins:0],[W,t.p1?t.p1+ins:0]],BX=[[0,H-(b.p0?b.p0+ins:0)],[W,H-(b.p1?b.p1+ins:0)]];
 const X=(A,B)=>{const [[a,b1],[c,d1]]=A,[[e,f],[g2,h]]=B,D2=(a-c)*(f-h)-(b1-d1)*(e-g2);const u=a*d1-b1*c,v=e*h-f*g2;return[(u*(e-g2)-(a-c)*v)/D2/W,(u*(f-h)-(b1-d1)*v)/D2/H]};
 const cl=p=>p.map(v=>Math.max(0,Math.min(1,v)));
 return{quad:[X(LX,TX),X(RX,TX),X(RX,BX),X(LX,BX)].map(cl),conf:[t.c,r.c,b.c,l.c]}}
function homo(q,w,h){ // prostokąt w×h -> czworokąt q (piksele)
 const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1;
 const g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D;return[(x1-x0+g*x1)/w,(x3-x0+k*x3)/h,x0,(y1-y0+g*y1)/w,(y3-y0+k*y3)/h,y0,g/w,k/h]}
function outSize(q,W,H,max){const p=q.map(([x,y])=>[x*W,y*H]),d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const w=(d(p[0],p[1])+d(p[3],p[2]))/2,h=(d(p[0],p[3])+d(p[1],p[2]))/2,k=Math.min(1,max/Math.max(w,h));return[Math.max(8,Math.round(w*k)),Math.max(8,Math.round(h*k))]}
function warp(d,W,H,quad,w,h,out){const m=homo(quad.map(([x,y])=>[x*(W-1),y*(H-1)]),w-1,h-1);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const z=m[6]*x+m[7]*y+1;let u=(m[0]*x+m[1]*y+m[2])/z,v=(m[3]*x+m[4]*y+m[5])/z;u=Math.max(0,Math.min(W-1.001,u));v=Math.max(0,Math.min(H-1.001,v));
  const i=u|0,j=v|0,a=u-i,b=v-j,p=(j*W+i)<<2,q=p+(W<<2),o=(y*w+x)<<2;for(let c=0;c<3;c++)out[o+c]=(d[p+c]*(1-a)+d[p+4+c]*a)*(1-b)+(d[q+c]*(1-a)+d[q+4+c]*a)*b;out[o+3]=255}
 return out}
// światło: rozciągnięcie jasności bez zmiany charakteru koloru
function enhance(d){const hs=new Uint32Array(256),n=d.length/4;for(let i=0;i<d.length;i+=4)hs[(d[i]*.3+d[i+1]*.59+d[i+2]*.11)|0]++;
 const pc=q=>{let s=0;for(let i=0;i<256;i++){s+=hs[i];if(s>=q*n)return i}return 255};const lo=Math.min(28,pc(.01)),hi=Math.max(pc(.985),150),k=Math.min(1.45,(246-6)/(hi-lo));if(k<=1.02&&lo<8)return d;
 for(let i=0;i<d.length;i+=4)for(let c=0;c<3;c++)d[i+c]=Math.max(0,Math.min(255,(d[i+c]-lo)*k+6));return d}
root.Okladka={detectQuad,outSize,warp,enhance};
})(typeof window!=="undefined"?window:globalThis);
