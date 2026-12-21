// Procedural light passes for the four 960px plates. Raw RGB in and out.
#include <cmath>
#include <cstdio>
#include <algorithm>
#include <cstdlib>
using namespace std;
constexpr float tau=6.283185307f;
constexpr int W=960;
int H;
float t;
struct RGB{unsigned char r,g,b;};
RGB plate[620][W], frame[620][W];
float sat(float a){return clamp(a,0.f,1.f);}
float frac(float a){return a-floor(a);}
float sq(float a){return a*a;}
float bell(float a){return max(0.f,1-a*a);}
float wave(float a){return .5f+.5f*cos(tau*a);}
float pulse(float a,float w){return sq(bell((frac(a+.5f)-.5f)/w));}
void light(int x,int y,float r,float g,float b){
 if(x<0||x>=W||y<0||y>=H)return;
 auto &p=frame[y][x];
 p={(unsigned char)clamp(p.r+r,0.f,255.f),(unsigned char)clamp(p.g+g,0.f,255.f),(unsigned char)clamp(p.b+b,0.f,255.f)};
}
void glint(float x,float y,float size,float gain,float warmth=.25f){
 for(int i=int(x-size*6);i<=x+size*6;i++)for(int j=int(y-size*6);j<=y+size*6;j++){
  float u=(i-x)/size,v=(j-y)/size,d=u*u+v*v;
  float glow=gain*sq(max(0.f,1-d/36))/(1+d*.55f),core=gain*sq(max(0.f,1-d*.45f));
  light(i,j,225*glow+130*core,185*warmth*glow+190*core,140*warmth*glow+150*core);
 }
}
struct Point{float x,y;};
void radio(){
 float f=frac(t*2),u=f<.5f?2*f:2-2*f;
 for(int x=302;x<=653;x++){
  float s=(x-302)/351.f,center=430-29*cos(tau*(s-.46f))+15*(s-.5f);
  float a=sat(20*min(s,1-s));
  for(int y=357;y<485;y++){
   auto c=plate[y][x];
   float k=a*sat((c.r-c.g)/75.f)*sq(bell((s-u)/.225f));
   light(x,y,230*k,113*k,75*k);
  }
  for(int i=-2;i<=2;i++){
   float y=center+i*(5+7*sin(tau*(s-2*t)))+4*sin(tau*(s*2-4*t));
   float k=a*sq(bell((s-u)/.245f))/(1+abs(i));
   glint(x,y,1.25f,.24f*k,.18f);
  }
  if(x==int(302.5f+351*u))glint(x,center,4,1.8f*a,.72f);
 }
 for(int i=0;i<2;i++){
  float k=pulse(f-i*.5f,.145f);
  glint(i?650:313,i?476:438,6,k*1.6f,.16f);
  float x=i?795:172,y=i?380:333;
  for(int j=0;j<3;j++){
   float r=14+frac(f*2+j/3.f)*59;
   for(int h=0;h<240;h++){
    float a=tau*h/240;
    glint(x+r*cos(a),y+r*.53f*sin(a),.86f,k*bell(r/74)*.63f,.07f);
   }
  }
 }
}
void neural(){
 Point points[]={{285,147},{321,116},{353,114},{390,101},{412,83},{479,110},{530,80},{582,107},{604,138},{610,166},{566,150},{511,149},{442,136},{415,125},{388,148},{423,175},{511,149},{542,114},{582,107},{652,105}};
 for(int i=0;i<19;i++){
  auto a=points[i],b=points[i+1];
  float p=frac(t*2-i*.047f);
  glint(a.x,260+a.y,4,1.6f*pulse(p,.108f),.23f);
  for(int j=0;j<45;j++){
   float v=j/45.f,k=pulse(p-v*.047f,.046f);
   if(k>0)glint(a.x+(b.x-a.x)*v,260+a.y+(b.y-a.y)*v,1.05f,.44f*k,.26f);
  }
 }
 for(int i=0;i<3;i++){
  float r=9+frac(2*t+i/3.f)*60;
  for(int j=0;j<300;j++){
   float a=tau*j/300;
   glint(511+r*cos(a),409+.63f*r*sin(a),.94f,.47f*sq(bell(r/69)),.13f);
  }
 }
 glint(511,409,6,1.8f*wave(t*2),.25f);
}
void laser(){
 float v=.5f-.45f*cos(tau*t),x0=457-300*v,y0=268+207*v,x1=773-211*v,y1=321+242*v;
 for(int x=85;x<874;x++){
  float u=(x-x0)/(x1-x0),cy=y0+(y1-y0)*u,k=sat((.77f-abs(u-.5f))*4);
  for(int y=260;y<620;y++){
   auto &c=frame[y][x];
   float dy=y-398-.164f*(x-480);
   float original=bell(dy/43);
   if(original>0){
    // Neutralize the painted beam, bridging its core along the ridge direction.
    float k=min(1.f,original*1.9f)*sat((c.r-c.g)/40.f);
    int dx=round(8*clamp((x-505)/117.f,-1.3f,.6f));
    int shift=dy<0?-9:9;
    auto sample=plate[y+shift][x+(dy<0?-dx:dx)];
    float gray=c.g*(1-k*.13f),mix=sat((8-abs(dy))*.25f);
    gray=gray*(1-mix)+sample.g*mix;
    gray=min(255.f,gray+original*k*(.22f*gray+8));
    k=max(k,mix);
    c={(unsigned char)(c.r*(1-k)+gray*k),(unsigned char)(c.g*(1-k)+gray*k),(unsigned char)(c.b*(1-k)+gray*k)};
   }
   float d=abs(y-cy);
   if(d>36||k==0)continue;
   float h=k*sq(bell(d/2.5f)),b=k*sq(bell(d/35))*(.22f+.78f*sat(c.g/110.f));
   light(x,y,255*h+220*b+135*k*sq(bell(d/9)),108*h-40*b,90*h-28*b);
  }
 }
 glint(x0,y0,4.5f,1.3f,.15f);glint(x1,y1,4.5f,1.3f,.15f);
 glint((x0+x1)*.5f,(y0+y1)*.5f,5,1.15f,.3f);
}
void dial(){
 for(int y=32;y<536;y++)for(int x=10;x<515;x++){
  float u=x-262,v=y-285,r=hypot(u,v);
  if(r<111||r>247)continue;
  float angle=atan2(u,-v)/tau;
  if(r<130&&abs(u)<10&&v<0){
   unsigned char b=3+126*sat(1.1f-abs(r-120));
   frame[y][x]={b,b,b};
  }
  float lag=frac(t-angle);
  if(lag>.135f)continue;
  float p=sq(1-lag/.135f);
  if(r>=133){
   auto c=plate[y][x];
   float k=p*sat((c.g-48)/52.f);
   light(x,y,96*k,-164*k,-189*k);
  }else if(r<127){
   float k=p*sq(bell((r-120)/5));
   light(x,y,249*k,45*k,24*k);
  }
 }
 glint(262+120*sin(tau*t),285-120*cos(tau*t),5.6f,2,.62f);
}
int main(int argc,char**argv){
 if(argc!=2)return 1;
 int n=atoi(argv[1]),heights[]={565,591,620,576};
 if(n<0||n>3)return 1;
 H=heights[n];
 if(fread(plate,sizeof(RGB),W*H,stdin)!=size_t(W*H))return 2;
 void (*draw[])()={radio,neural,laser,dial};
 for(int i=0;i<150;i++){
  t=float(i)/150;
  for(int y=0;y<H;y++)copy_n(plate[y],W,frame[y]);
  draw[n]();
  if(n<3)glint(60,50,5,.8f*sq(wave(2*t)),.08f);
  fwrite(frame,sizeof(RGB),W*H,stdout);
 }
}
