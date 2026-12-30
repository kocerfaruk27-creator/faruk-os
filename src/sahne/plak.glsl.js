export default `#version 300 es
precision highp float;
uniform vec2 uR,uKay,uFare;
uniform float uT,uAc,uRot,uCal,uUzak,uAci,uK[5];
uniform int uSifir;
uniform vec3 uIgne,uLamba,uSaksi,uE1,uE2;
uniform sampler2D uDuvar,uLale;
out vec4 o;
#define TAU 6.2831853
const float R=1.25,D=.86,H=.93;
const vec3 SICAK=vec3(1.,.6,.26);
float hs(float n){return fract(sin(n*127.1)*43758.5453);}
mat2 don(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float kutu(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float kapsul(vec3 p,vec3 a,vec3 b,float r){vec3 k=p-a,n=b-a;return length(k-n*clamp(dot(k,n)/dot(n,n),0.,1.))-r;}
float silindir(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
vec2 bir(vec2 a,vec2 b){return a.x<b.x?a:b;}
const vec3 PIV=vec3(1.52,.24,-.62);

vec2 dis(vec3 p){
  vec3 y=uIgne-PIV,yan=normalize(vec3(-y.z,0.,y.x)),m=PIV+y*.52+yan*-.09,b=PIV+y*.86+yan*-.045;
  vec2 d=vec2(kapsul(p,PIV-y*.17,PIV,.03),1.);
  d=bir(d,vec2(kapsul(p,PIV-y*.24,PIV-y*.13,.075),1.));
  d=bir(d,vec2(min(kapsul(p,PIV,m,.026),kapsul(p,m,b,.024)),1.));
  d=bir(d,vec2(kapsul(p,b,uIgne+vec3(0,.03,0),.052),1.));
  d=bir(d,vec2(silindir(p-vec3(PIV.x,.09,PIV.z),.15,.1),2.));
  d=bir(d,vec2(length(p-uLamba)-.2,3.));
  d=bir(d,vec2(silindir(p-vec3(uLamba.x,.1,uLamba.z),.13,.1),2.));
  vec3 s=p-uSaksi;float h=clamp(s.y/.36,0.,1.);
  d=bir(d,vec2(max(length(s.xz)-mix(.13,.2,h)-step(.8,h)*.02,abs(s.y-.18)-.18)*.8,4.));
  return d;
}
// Odadaki eşyalar: koltuk, lambader, pano, televizyon, domates
vec2 ic(vec3 p){
  vec2 d=vec2(9.,0.);vec3 q;
  q=p-vec3(.40,-(1.-uK[0])*.7,.34);q.xz=don(-2.3)*q.xz;
  float k=kutu(q-vec3(0,.10,0),vec3(.17,.07,.15),.03);
  k=min(k,kutu(q-vec3(0,.22,-.13),vec3(.17,.17,.045),.03));
  k=min(k,kutu(q-vec3(.17,.14,.0),vec3(.04,.12,.15),.03));k=min(k,kutu(q-vec3(-.17,.14,.0),vec3(.04,.12,.15),.03));
  d=bir(d,vec2(k,10.));
  q=p-vec3(.70,-(1.-uK[1])*.8,.02);
  d=bir(d,vec2(min(silindir(q-vec3(0,.24,0),.011,.24),silindir(q,.07,.015)),11.));
  d=bir(d,vec2(max(length(q.xz)-.13+(q.y-.5)*.45,abs(q.y-.5)-.075)*.8,12.));
  q=p-vec3(-.60,-(1.-uK[2])*.8,.28);q.xz=don(1.12)*q.xz;
  d=bir(d,vec2(kutu(q-vec3(0,.25,0),vec3(.15,.25,.08),.012),13.));
  q=p-vec3(-.12,-(1.-uK[3])*.7,-.66);
  d=bir(d,vec2(min(kutu(q-vec3(0,.05,0),vec3(.2,.05,.08),.01),kutu(q-vec3(0,.23,0),vec3(.17,.125,.085),.025)),14.));
  q=p-vec3(-.10,-(1.-uK[4])*.7,.68);
  d=bir(d,vec2(silindir(q-vec3(0,.05,0),.07,.05),15.));
  float y=9.;for(int i=0;i<4;i++){float f=float(i);y=min(y,length(q-vec3(sin(f*2.4)*.06,.15+f*.065,cos(f*2.4)*.06))-.068+.02*sin(q.x*60.)*sin(q.y*55.)*sin(q.z*60.));}
  d=bir(d,vec2(y*.7,16.));
  return d;
}
// Normaller döngüyle: aynı fonksiyon dört kez açılmasın diye (derleme süresi)
vec3 yonu(int i){return .5773*(2.*vec3(((i+3)>>1)&1,(i>>1)&1,i&1)-1.);}
vec3 nd(vec3 p){vec3 n=vec3(0);for(int i=uSifir;i<4;i++){vec3 e=yonu(i);n+=e*dis(p+e*.004).x;}return normalize(n);}
vec3 ni(vec3 p){vec3 n=vec3(0);for(int i=uSifir;i<4;i++){vec3 e=yonu(i);n+=e*ic(p+e*.005).x;}return normalize(n);}
float pencere(float u,float v){float a=abs(fract(u*3.)-.5)/3.;return smoothstep(.083,.078,a)*smoothstep(.14,.17,v)*smoothstep(.91,.88,v);}

vec3 oda(vec3 p,vec3 d,float h){
  float derin=D*uAc,a=dot(d.xz,d.xz),b=dot(p.xz,d.xz),c=dot(p.xz,p.xz)-h*h;
  float tw=(-b+sqrt(max(b*b-a*c,0.)))/a,tf=(-derin-p.y)/d.y,t=min(tw,tf);
  mat2 M=don(uRot);vec3 q=p,e=d;q.xz=M*q.xz;e.xz=M*e.xz;
  vec3 taban=vec3(0,derin,0);
  float s=0.;vec2 m=vec2(9,0);
  if(uAc>.9)for(int i=uSifir;i<40;i++){m=ic(q+e*s+taban);if(m.x<.003||s>t)break;s+=m.x;}
  vec3 L=vec3(.70,.50,.02);
  float yan=uK[1];
  if(s<t&&m.x<.01&&uAc>.9){
    vec3 w=q+e*s+taban,n=ni(w),l=L-w;float u2=dot(l,l);l/=sqrt(u2);
    float is=max(dot(n,l),0.)/(1.+3.5*u2)*1.7*yan+.30+.22*max(n.y,0.);
    vec3 k=vec3(.12,.42,.40);float par=0.;
    if(m.y==11.)k=vec3(.5,.36,.2);
    if(m.y==12.){return vec3(1.15,.68,.24)*(.35+.65*yan);}
    if(m.y==13.){k=vec3(.62,.62,.57);vec3 r=w-vec3(-.60,0,.28);r.xz=don(1.12)*r.xz;
      if(r.z<-.07){vec2 g=r.xy;
        if(abs(g.x)<.105&&abs(g.y-.37)<.07)return vec3(.10,.55,.52)*(1.+.5*step(.0,sin(g.y*170.)));
        for(int i=0;i<4;i++){float f=float(i);if(length(g-vec2(-.09+f*.06,.23))<.02)return mix(vec3(.10,.28,.10),vec3(.35,1.6,.45),step(.35,hs(f+floor(uT*(1.5+f*.4)))));}
        if(abs(g.y-.11)<.06&&abs(g.x)<.11)k=vec3(.28)+.2*step(0.,sin(g.x*120.));}}
    if(m.y==14.){k=vec3(.42,.20,.09);vec2 g=w.xy-vec2(-.12,.23);
      if(w.z>-.60&&abs(g.x)<.13&&abs(g.y)<.09)return vec3(.35,.62,1.)*(.8+.5*sin(uT*3.+sin(uT*7.3)))*(.7+.3*sin(g.y*260.))+vec3(.3,.15,.05);}
    if(m.y==15.)k=vec3(.62,.25,.12);
    if(m.y==16.){k=vec3(.18,.42,.14);if(hs(floor(w.x*22.)+floor(w.y*20.)*7.+floor(w.z*22.)*13.)>.78)k=vec3(1.1,.18,.08);}
    return k*is*vec3(1.25,1.05,.82);
  }
  vec3 w=q+e*t;
  float bak=clamp((w.y+derin)/max(derin,.001),0.,1.);
  if(tw<tf){
    float u=atan(w.z,w.x)/TAU,pn=pencere(u,bak);
    vec3 k=textureLod(uDuvar,vec2(u,bak),1.).rgb;k*=k;
    vec3 l=L-vec3(w.x,w.y+derin,w.z);
    float is=.42+1.25*yan/(1.+4.*dot(l,l));
    is*=mix(.55,1.,smoothstep(0.,.22,bak));
    return k*mix(vec3(1.25,.95,.72)*is*1.45,vec3(1.02),pn);
  }
  float r=length(w.xz),g=atan(w.z,w.x);
  float tah=floor(w.x*9.);
  vec3 k=vec3(.42,.20,.085)*(.75+.35*hs(tah))*(.9+.1*sin(w.z*40.+tah*9.));
  k*=smoothstep(.0,.05,abs(fract(w.x*9.)-.0)+.02);
  if(r<.44){float z=step(.5,fract(g/TAU*5.+r*1.5));k=mix(uE1,uE2,z)*.62;if(r>.415)k=uE2*.75;if(r<.02)k=vec3(.02);}
  vec3 l=L-vec3(w.x,0,w.z);
  float is=.34+1.5*yan/(1.+4.*dot(l,l));
  is*=mix(1.,smoothstep(.0,.2,h-r)*.5+.5,uAc);
  vec3 pen=vec3(0);
  for(int i=0;i<3;i++){float f=float(i),aa=(f+.5)/3.*TAU;vec2 yn=vec2(cos(aa),sin(aa));float ile=dot(w.xz,yn),en=dot(w.xz,vec2(-yn.y,yn.x));
    vec3 rk=i==0?vec3(.95,.55,.75):i==1?vec3(1.,.5,.3):vec3(1.,.78,.35);
    pen+=rk*smoothstep(.34,.26,abs(en))*smoothstep(.1,.45,ile)*smoothstep(.02,.05,abs(en))*.55;}
  return k*(is*vec3(1.2,1.,.75)+pen*uAc);
}

void main(){
  vec2 v=(gl_FragCoord.xy*2.-uR)/min(uR.y,uR.x*1.35)-uKay;
  float az=uFare.x*.16,el=uAci+uFare.y*.05;
  vec3 yon=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el)),ro=yon*uUzak;
  vec3 f=-yon,sag=normalize(cross(f,vec3(0,1,0))),yuk=cross(sag,f);
  vec3 rd=normalize(f*3.5+sag*v.x+yuk*v.y);
  float h=max(uAc*H,0.);
  float ust=(.05-ro.y)/rd.y;if(ust<0.)ust=40.;
  vec3 p=ro+rd*ust;float r=length(p.xz);
  vec3 col;float son=ust;
  vec2 lp=p.xz-uLamba.xz;float ld=dot(lp,lp);
  float isik=1.35/(1.+2.6*ld);
  if(r<R){
    if(r<h){col=oda(p,rd,h);}
    else{
      float g=atan(p.z,p.x),ya=.5+.5*sin(r*190.);
      vec2 ln=normalize(uLamba.xz);float ka=abs(dot(normalize(p.xz),ln)),kb=abs(dot(normalize(p.xz),normalize(vec2(-.75,.66))));
      col=vec3(.010,.009,.008)+vec3(.045,.034,.024)*ya*(.35+isik);
      col+=SICAK*(pow(ka,40.)*.75+pow(ka,7.)*.05)*(.35+.65*ya)/(1.+.5*ld);
      col+=vec3(.35,.5,.62)*pow(kb,44.)*.26*(.35+.65*ya);
      float bos=abs(fract(r*5.5)-.5);col*=mix(.45,1.,smoothstep(.0,.05,bos));
      col+=.05*step(.988,fract((g+uRot)/TAU*3.+floor(r*22.)*.37))*ya;
      if(r<.44&&h<.44){float z=step(.5,fract((g+uRot)/TAU*5.+r*1.5));col=mix(uE1,uE2,z)*.5*(.6+isik);if(r>.415)col=uE2*.6;if(r<.02)col=vec3(.9);}
      col+=vec3(1.,.46,.14)*exp(-(r-h)*26.)*uAc*(.95+.12*sin(uT*2.1)*uCal);
      col+=vec3(.42,.28,.15)*smoothstep(R-.025,R-.01,r)*(.25+isik*.8);
    }
  }else{
    float ar=(-2.35-ro.z)/rd.z;vec3 w=ro+rd*ar;
    if(p.z<-2.35||ust>39.){
      son=ar;float x=w.x*13.,n=floor(x),bo=.62+.2*hs(n+3.),fx=fract(x);
      col=vec3(.022,.015,.011);
      vec3 sr=hs(n)>.66?vec3(.36,.12,.06):hs(n)>.33?vec3(.10,.19,.19):vec3(.33,.22,.10);
      float ly=w.y-.06;
      if(ly>0.&&ly<bo)col=sr*(.35+.65*smoothstep(0.,.3,fx)*smoothstep(1.,.7,fx))*(.55+.35*step(.5,hs(n+9.)));
      if(ly>bo&&hs(n+41.)>.9&&ly<.8)col=vec3(.02);
      if(w.y>1.0&&w.y<1.07)col=vec3(.20,.10,.045);
      if(w.y>1.07&&w.y<1.62){float mx=w.x*3.2,mn=floor(mx),mf=fract(mx);
        if(mf>.05&&w.y<1.55){col=vec3(.13,.125,.11);vec2 q=vec2(mf*4.,(w.y-1.12)*9.);vec2 c=floor(q);vec2 z=fract(q)-.5;
          if(c.y>0.&&c.y<4.&&c.x>0.&&c.x<3.&&length(z)<.3)col=mix(vec3(.05,.10,.05),hs(mn)>.75?vec3(1.3,.5,.12):vec3(.25,1.15,.4),step(.42,hs(c.x+c.y*5.+mn*17.+floor(uT*(.4+hs(mn+c.y)*.8)))));}}
      vec2 lw=vec2(w.x-uLamba.x,w.y-uLamba.y);float q2=dot(lw,lw)+pow(-2.35-uLamba.z,2.);
      col*=.42+2.6/(1.+2.4*q2)*SICAK*1.5;
    }else{
      vec2 b=abs(p.xz-vec2(.22,0.))-vec2(1.72,1.42);float s=length(max(b,0.))+min(max(b.x,b.y),0.)-.08;
      float dm=sin(p.z*34.+sin(p.x*3.)*2.+sin(p.x*11.)*.4);
      col=vec3(.075,.040,.020)*(.8+.3*dm);
      if(s<0.)col=vec3(.058,.050,.043);
      col*=.22+isik*SICAK*2.4;
      col+=vec3(.55,.36,.18)*smoothstep(.016,.004,abs(s))*(.10+isik*.5);
      float hal=r-R;
      if(hal<.05){float g=atan(p.z,p.x);col=mix(vec3(.05,.045,.04),vec3(.62,.40,.18)*(.16+isik*.8),step(.5,fract(g/TAU*120.+uRot*19.1)));}
      else col*=mix(.35,1.,smoothstep(.07,.34,hal));
      col*=mix(.4,1.,smoothstep(.1,.34,length(p.xz-uSaksi.xz)));
    }
  }
  float t=max(uUzak-3.,.5);vec2 m=vec2(9,0);
  for(int i=uSifir;i<44;i++){m=dis(ro+rd*t);if(m.x<.004||t>son)break;t+=m.x;}
  if(t<son&&m.x<.02){
    son=t;vec3 w=ro+rd*t,n=nd(w),l=uLamba-w;float u2=dot(l,l);l/=sqrt(u2);
    float is=max(dot(n,l),0.)*2.2/(1.+1.8*u2),kn=pow(1.-max(dot(n,-rd),0.),2.);
    if(m.y==1.)col=vec3(.80,.52,.24)*(.10+is*.75+kn*.9)+vec3(.9,.65,.35)*pow(max(dot(reflect(rd,n),l),0.),14.)*1.6;
    if(m.y==2.)col=vec3(.22,.15,.09)*(.25+is*2.)+SICAK*kn*.18;
    if(m.y==3.){float ic2=max(dot(n,-rd),0.);col=mix(vec3(.95,.30,.05),vec3(1.25,.82,.36),pow(ic2,1.4))*(1.+.05*uCal*sin(uT*5.));}
    if(m.y==4.)col=vec3(.60,.24,.12)*(.14+is*1.5+kn*.12);
  }
  // Ters lale: girişte çizilen çiçeğin aynısı
  vec3 kk=normalize(vec3(ro.x-uSaksi.x,0,ro.z-uSaksi.z)),ye=normalize(vec3(0,1,0)-kk*.55),nn=normalize(kk+vec3(0,.55,0));
  vec3 kok=uSaksi+vec3(0,.34,0);float lt=dot(kok-ro,nn)/dot(rd,nn);
  if(lt<son){vec3 w=ro+rd*lt-kok;vec2 q=vec2(dot(w,normalize(cross(vec3(0,1,0),kk))),dot(w,ye));
    q.x+=sin(uT*.9)*.03*q.y*q.y;vec2 uv=vec2(q.x/.70+.5,q.y/1.28);
    if(uv.x>0.&&uv.x<1.&&uv.y>.02&&uv.y<1.){vec4 z=textureLod(uLale,uv,1.);z.rgb/=max(z.a,.01);
      col=mix(col,z.rgb*z.rgb*vec3(1.75,1.35,1.)*1.35,smoothstep(.25,.6,z.a));}}
  float yk=dot(uLamba-ro,rd);vec3 yd=ro+rd*yk-uLamba;float y2=dot(yd,yd);
  if(yk<son+.6)col+=SICAK*(.030/(y2+.05))*.75;
  vec2 vg=gl_FragCoord.xy/uR-.5;col*=1.-dot(vg,vg)*.85;
  o=vec4(sqrt(max(col,0.)*.9),1.);
}`;
