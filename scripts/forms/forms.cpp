// Four Forms. A deterministic, CPU-only rasterizer for the ZOR studies.
// g++ -O3 -ffast-math -std=c++17 forms.cpp -o forms
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdio>
#include <cstdlib>
using namespace std;
constexpr float tau=6.28318530718f;
struct V{
 float x,y,z;
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 V operator*(float k)const{return{x*k,y*k,z*k};}
 V X(float a)const{return{x,y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)};}
 V Y(float a)const{return{x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a)};}
 V Z(float a)const{return{x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z};}
};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
V norm(V a){return a*(1.f/sqrt(1e-15f+dot(a,a)));}
float sat(float a){return min(1.f,max(a,0.f));}
float sq(float x){return x*x;}
float strip(float d,float w){return 1.f/(1+sq(sq(d/w)));}
int W,H;float cx,zoom,A,ax,ay,az;bool badge;
vector<float> depth;
vector<unsigned char> rgb;
struct P{V v,c;};
const V ivory{255,246,227},red{255,41,13},ink{7,7,9};
V view(V p){return p.Z(az).X(ax).Y(ay);}
P project(V p,V normal,int mat){
 p=view(p); V n=view(normal),eye=norm(V{0,0,7}-p);
 if(dot(n,eye)<0)n=n*-1;
 V r=n*(2*dot(n,eye))-eye;
 float u=r.x,v=r.y,w=r.z;
 float rim=1-sat(dot(n,eye));rim=rim*rim*rim;
 float soft=.08f+.29f*sat(v+.16f)+.22f*sat(-u*.6f-w);
 float spec=.96f*strip(v+.32f*u-.62f,.16f)+.79f*strip(u+.32f*w+.65f,.115f)*sat(1.2f+v)
           +.85f*strip(v-.18f*w+.78f,.05f)+.68f*strip(u-.24f,.045f)*sat(-v*3)
           +.83f*strip(w+.79f,.08f);
 float hot=strip(u-.8f,.12f)*sat(.7f-v)+.36f*strip(v+.4f,.055f);
 float occ=.45f+.55f*sat(.52f+dot(p,n)*.65f);
 V color=ivory*((soft+spec+.45f*rim)*occ)+red*(hot*.8f)+V{1,4,9};
 if(mat==1)color=red*(.42f+.39f*sat(v)+.27f*sat(-u)+hot*.43f)+ivory*(spec*spec*.3f+rim*.32f);
 if(mat==2)color=color*.19f+ivory*(spec*spec*.23f);
 if(mat==3)color=red*(1.f+.4f*rim)+ivory*(.7f*spec*spec);
 if(mat==4)color=ivory*.87f;
 float k=H*zoom*7/(7-p.z);
 return {{cx*W+k*p.x,H*.5f-k*p.y,p.z},color};
}
void tri(P a,P b,P c){
 V u=b.v-a.v,v=c.v-a.v;float det=u.x*v.y-u.y*v.x;
 if(abs(det)<.001f)return;
 int l=max(0,(int)min({a.v.x,b.v.x,c.v.x})),r=min(W-1,(int)max({a.v.x,b.v.x,c.v.x}));
 int top=max(0,(int)min({a.v.y,b.v.y,c.v.y})),bot=min(H-1,(int)max({a.v.y,b.v.y,c.v.y}));
 V m=b.c-a.c,n=c.c-a.c;
 float ux=v.y/det,uy=-v.x/det,vx=-u.y/det,vy=u.x/det;
 for(int y=top;y<=bot;y++){
  float f=(l+.5f-a.v.x)*ux+(y+.5f-a.v.y)*uy,g=(l+.5f-a.v.x)*vx+(y+.5f-a.v.y)*vy;
  for(int x=l;x<=r;x++,f+=ux,g+=vx){
   if(f<-.0001f||g<-.0001f||f+g>1.0001f)continue;
   int i=y*W+x;float z=a.v.z+f*u.z+g*v.z;
   if(z<depth[i])continue;
   depth[i]=z; V d=a.c+m*f+n*g;
   rgb[3*i]=min(255.f,max(0.f,d.x));rgb[3*i+1]=min(255.f,max(0.f,d.y));rgb[3*i+2]=min(255.f,max(0.f,d.z));
  }
 }
}
template<class F>void grid(int nu,int nv,F fn){
 vector<P> a(nv+1),b(nv+1);
 for(int j=0;j<=nu;j++){
  for(int k=0;k<=nv;k++){
   b[k]=fn(j*(tau/nu),k*(tau/nv));
   if(j&&k){tri(a[k-1],b[k-1],a[k]);tri(b[k-1],b[k],a[k]);}
  }
  swap(a,b);
 }
}
void ball(V p,float r,int m){
 grid(r>.12f?112:16,r>.12f?56:8,[=](float u,float v){
  V n=V{1,0,0}.Y((v-tau*.5f)*.5f).Z(u);return project(p+n*r,n,m);
 });
}
template<class F>void tube(F path,float r,int m,int steps=212,int slices=28){
 grid(steps,slices,[=](float u,float v){
  V p=path(u),d=norm(path(u+.001f)-path(u-.001f));
  V e=norm(cross(d,p)),h=cross(e,d),n=e*cos(v)+h*sin(v);
  return project(p+n*r,n,m);
 });
}
void iris(){
 ax=.36f*sin(A);ay=.4f*cos(A);az=.18f*sin(A);zoom=.253f;
 for(int j=0;j<48;j++){
  const float a=tau*j/48, tilt=a*2+A;
  V center=V{1.07f,0,0}.Z(a);
  grid(60,16,[=](float u,float v){
   float thick=.032f;
   V e=V{cos(u),0,sin(u)}.Z(tilt).Z(a);
   V n=e*cos(v)+V{0,1,0}.Z(tilt+a)*sin(v);
   V p=center+e*.53f+n*thick;
   return project(p,n,j%8==0?1:0);
  });
 }
 ball({0,0,0},.31f,3);
}
void helix(){
 ax=-.33f*cos(A);ay=.29f*sin(A);az=-.52f;zoom=.255f;
 for(int i=0;i<3;i++){
  auto f=[=](float u){float b=u*3+i*tau/3+A;return V{1.15f+.4f*cos(b),0,.4f*sin(b)}.Z(u);};
  tube(f,i==0?.095f:.143f,i?0:1,320,44);
  if(i==0)ball(f(A),.144f,3);
 }
 for(int i=0;i<48;i++){
  float u=i*tau/48;
  auto f=[=](float b){return V{1.15f+.4f*cos(b),0,.4f*sin(b)}.Z(u);};
  tube(f,.012f,2,48,10);
 }
}
void knot(){
 ax=.44f+.46f*sin(A);ay=A;az=.34f*cos(A);zoom=.226f;
 for(int j=0;j<12;j++){
  auto f=[=](float u){
   V q{sin(u)+2*sin(2*u),cos(u)-2*cos(2*u),-1.34f*sin(3*u)};
   V d=norm({cos(u)+4*cos(2*u),-sin(u)+4*sin(2*u),-4.02f*cos(3*u)});
   V e=norm(cross(d,q)),h=cross(e,d);
   const float b=tau*j/12+A+u*4;
   return q*.475f+e*(.235f*cos(b))+h*(.235f*sin(b));
  };
  tube(f,.061f,j%6==0?1:0,416,14);
 }
}
void orbits(){
 ax=.26f*cos(A);ay=.36f*sin(A);az=-.45f;zoom=.237f;
 for(int i=0;i<5;i++){
  float r=1.68f-.246f*i,base=i*.72f,angle=sin(A+i*.9f)*(i?.93f:.29f);
  auto path=[=](float u){return V{r*cos(u),r*sin(u),0}.X(angle).Z(base);};
  tube(path,.078f,i==2?1:0,196,36);
  ball(path(A*(i%2?1:-1)+base),.115f,i==2?4:3);
  for(int j=0;j<48;j++)ball(path(tau*j/48)+V{0,0,.08f}.X(angle).Z(base),j%4?.009f:.021f,2);
 }
 ball({0,0,0},.4f,1);
}
void frame(int scene,float t){
 A=tau*t;cx=badge?.5f:.655f;
 fill(depth.begin(),depth.end(),-100.f);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  float u=(x-W*cx)/H,v=(y-.5f*H)/H,r=u*u+v*v;
  float value=1/(1+20*r);
  int idx=(y*W+x)*3;
  rgb[idx]=7+47*value;rgb[idx+1]=7+7*value;rgb[idx+2]=9+4*value;
 }
 switch(scene){case 0:iris();break;case 1:helix();break;case 2:knot();break;default:orbits();}
 fwrite(rgb.data(),1,rgb.size(),stdout);
}
int main(int argc,char **argv){
 if(argc!=6)return 1;
 W=atoi(argv[1]);H=atoi(argv[2]);int scene=atoi(argv[3]),count=atoi(argv[4]);badge=atoi(argv[5]);
 rgb.resize(W*H*3);depth.resize(W*H);
 for(int i=0;i<count;i++)frame(scene,(float)i/count);
}
