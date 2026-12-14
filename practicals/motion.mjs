// SI throughout. θ in radians. Tangential damping force = −b v.
export const radians=degrees=>degrees*Math.PI/180;
export const smallPeriod=({L,g})=>2*Math.PI*Math.sqrt(L/g);
export function exactPeriod(p){
 let a=1,b=Math.cos(radians(p.angle)/2);
 for(let i=0;i<7;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];
 return smallPeriod(p)/a;
}
export function initial(p){return {theta:radians(p.angle),w:0,t:0,cycles:0,last:0};}
export function advance(s,p,dt,stopAt=Infinity){
 const a=(q,v)=>-p.g/p.L*Math.sin(q)-p.drag/p.mass*v;
 const n=Math.ceil(dt*480),h=dt/n;
 for(let i=0;i<n;i++){
   const {theta:q,w:v}=s;
   const a1=a(q,v),v2=v+h*a1/2,a2=a(q+h*v/2,v2);
   const v3=v+h*a2/2,a3=a(q+h*v2/2,v3),v4=v+h*a3,a4=a(q+h*v3,v4);
   s.theta+=h*(v+2*v2+2*v3+v4)/6;
   s.w+=h*(a1+2*a2+2*a3+a4)/6;
   // A full cycle ends at a turning point on the release side.
   if(v*p.angle>0&&s.w*p.angle<=0){
     s.cycles++;
     const sub=h*v/(v-s.w);
     s.last=s.t+sub;
     if(s.cycles===stopAt){
       s.theta=q+.5*v*sub;
       s.t=s.last;s.w=0;
       return s;
     }
   }
   s.t+=h;
 }
 return s;
}
export const energy=(s,p)=>p.mass*(.5*(s.w*p.L)**2+p.g*p.L*(1-Math.cos(s.theta)));
export const estimate=(L,t,n)=>4*Math.PI**2*L*(n/t)**2;
