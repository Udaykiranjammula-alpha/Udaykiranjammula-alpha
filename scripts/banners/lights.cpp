// Procedural light passes for the five 864px plates. Raw RGB in and out.
#include <cmath>
#include <cstdio>
#include <algorithm>
#include <cstdlib>
using namespace std;
constexpr float tau=6.283185307f;
constexpr int W=864;
int H;
float t;
struct RGB{unsigned char r,g,b;};
RGB plate[285][W], frame[285][W];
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
void record(){
 for(int y=0;y<284;y++)for(int x=0;x<840;x++){
  float u=x-119,v=(y-114)*3.62f,r=hypot(u,v),a=atan2(v,u)/tau-3*t;
  // Index ticks and a split foil arc, projected on the label. Keep the spindle clear.
  if(r>72&&r<208 && !(x>99&&x<140&&y<117)){
   float gold=bell((r-194)/2)*.6f+bell((r-92)/3)*.5f;
   gold+=bell((r-174)/7)*pulse(a*16,.22f)*.8f;
   gold+=bell((r-140)/8)*sat((.126f-abs(frac(a+.5f)-.5f))*80);
   gold+=bell((r-140)/8)*pulse(a+.17f,.012f);
   gold+=bell((r-140)/6)*pulse(a-.5f,.055f);
   light(x,y,68*gold,196*gold,149*gold);
  }
  if(r>231&&r<675&&(x<484||y>210)){
   float s=pulse(a,.035f)*bell((r-448)/188)*(.3f+.7f*sq(cos(r*.47f)));
   light(x,y,98*s,74*s,60*s);
  }
 }
 glint(506,207,2.7f,.35f+.64f*wave(6*t),.84f);
}
void microphone(){
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  auto c=plate[y][x];
  float r=hypot(x-430,(y-111)*1.28f);
  if(c.r>c.g*1.6f+9){
   float k=pulse(r/400-3*t,.115f),b=min(1.f,(c.r-c.g)/105.f);
   light(x,y,(k*269-51)*b,k*74*b,k*45*b);
  }else if(x<182||x>610){
   float k=pulse(r/410-3*t,.083f)*sat((x<182?182-x:x-610)/40.f);
   if(c.g>24)light(x,y,k*185,k*113,k*71);
  }
 }
 // Four sequential pickups under the grille
 for(int j=0;j<4;j++)glint(495+j*13,171-j*11,3.6f,pulse(2*t-.081f*j,.135f),.05f);
}
void cpu(){
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  auto c=plate[y][x];
  if((x<177||x>674)&&c.r>c.g*1.38f+10){
   float u=(x<177?x:x-674+224)/425.f,k=pulse(u-2*t,.17f),m=sat((c.r-c.g)/120.f);
   light(x,y,m*(322*k-118),m*(230*k-23),m*(142*k-18));
  }
  // Inverse projection onto the processor die.
  float u=((x-365)*.77f+(y-86)*(-1.f))/92,v=((y-86)+.232f*(x-365))/76;
  if(u>=0&&u<1&&v>=0&&v<1){
   float k=pulse(u-2*t+.43f,.17f)*sat(min(u,1-u)*9);
   float grid=max(pulse(u*8,.15f),pulse(v*8,.15f));
   light(x,y,k*(90+95*grid),k*(-35+95*grid),k*(-42+77*grid));
  }
 }
 for(int i=0;i<2;i++){
  float u=frac(2*t-.43f-.085f*i);
  glint(365+92*u,86-21*u,3,pulse(u-.5f,.5f),.22f);
 }
}
void dialogue(){
 for(int y=0;y<H;y++)for(int x=404;x<461;x++){
  float k=pulse(y/420.f-2*t+.18f,.14f)+pulse((285-y)/420.f-2*t+.18f,.14f);
  float s=k*sq(bell((x-432)/15.f));
  light(x,y,168*s,79*s,53*s);
 }
 for(int j=0;j<5;j++){
  for(int i=0;i<164;i++){
   float u=i/163.f, y=135+(j-2)*14*sin(u*3.14159f)+10*sin(tau*(u*1.5f-t+j*.16f));
   float k=pulse((j%2?1-u:u)*.65f-2*t+j*.18f,.1f)*sat(min(u,1-u)*10);
   for(int v=int(y)-2;v<=y+2;v++){
    float z=bell((v-y)/1.65f)*(.1f+k);
    light(351+i,v,192*z,116*z,97*z);
   }
   if(k>.997f)glint(351+i,y,1.35f,.85f,.6f);
  }
 }
 for(int i=0;i<2;i++){
  float k=pulse(t-.5f*i,.19f);
  glint(i?585:295,91,3.5f,k,.04f);
  for(int j=0;j<19;j++){
   float u=frac(t+j*.394f),x=185-179*u,y=19+frac(j*.618f)*140+9*sin(tau*u);
   glint(i?864-x:x,y,1.6f, .87f*sq(sin(u*tau*.5f)),.14f);
  }
 }
}
void riverside(){
 // Sample the S bend at successively shorter intervals as it recedes.
 float road[][2]={{467,286},{528,261},{577,239},{617,220},{644,202},{657,184},{657,168},{648,157},{625,146},{598,136},{579,128},{565,122},{562,116},{568,110},{590,102}};
 for(int j=0;j<3;j++){
  float a=frac(t+j*.333333f);
  for(int i=0;i<95;i++){
   float u=a-.0011f*i;
   if(u<=0)continue;
   int b=int(u*14);
   float f=u*14-b,x=road[b][0]+f*(road[b+1][0]-road[b][0]),y=road[b][1]+f*(road[b+1][1]-road[b][1]);
   if(y>192&&y<252&&x>499&&x<556)continue;
   float m=sat((1-u)*12)*sat(u*20)*(1-.6f*u);
   glint(x,y,(i?1.9f:4.3f)*(1-.49f*u),m*(i?.34f*sq(1-i/95.f):1.9f),.035f);
  }
 }
 for(int j=0;j<5;j++){
  float x=645+222*frac(t+j*.2f);
  glint(x,74-.017f*(x-645),1.65f,1.25f*sat((x-645)/20),.94f);
 }
 for(int i=0;i<215;i++){
  float x=714+149*frac(i*.618f), y=96+184*frac(i*.397f);
  if(x<705+(y-96)*.69f)continue;
  float k=pulse(t*3+i*.377f,.165f);
  float u=x+5*sin(tau*(t*2+i*.42f));
  for(int j=-7;j<=7;j++){
   float g=k*bell(j/7.f)*sat(plate[int(y)][int(x)].r/84.f);
   light(u+j,y,187*g,154*g,106*g);
  }
 }
 glint(506,224,4,.5f+.45f*wave(2*t),.62f);
}
int main(int argc,char**argv){
 if(argc!=3)return 1;
 int n=atoi(argv[1]),count=atoi(argv[2]);
 if(n<0||n>4||count<1)return 1;
 H=n>=3?285:284;
 if(fread(plate,sizeof(RGB),W*H,stdin)!=size_t(W*H))return 2;
 void (*draw[])()={record,microphone,cpu,dialogue,riverside};
 for(int i=0;i<count;i++){
  t=float(i)/count;
  for(int y=0;y<H;y++)copy_n(plate[y],W,frame[y]);
  draw[n]();
  fwrite(frame,sizeof(RGB),W*H,stdout);
 }
}
