// SI units unless explicitly noted. Models are independent of the renderer.
const check=(values,valid)=>{if(!values.every(Number.isFinite)||!valid)throw new RangeError('Invalid physical parameters');};
export function vector(a,b,angle){check([a,b,angle],a>=0&&b>=0&&angle>=0&&angle<=180);const r=angle*Math.PI/180,x=a+b*Math.cos(r),y=b*Math.sin(r);const magnitude=Math.hypot(x,y);return {x,y,magnitude,direction:magnitude<1e-12?null:Math.atan2(y,x)*180/Math.PI};}
export function kinematics(u,a,t){check([u,a,t],t>=0);return {x:u*t+a*t*t/2,v:u+a*t,a};}
export function forceMotion(m,F,mu,g,t){check([m,F,mu,g,t],m>0&&F>=0&&mu>=0&&g>0&&t>=0);const friction=Math.min(F,mu*m*g),net=F-friction,a=net/m;return {friction,net,a,v:a*t,x:a*t*t/2};}
export function energy(m,h,g,fraction){check([m,h,g,fraction],m>0&&h>=0&&g>0&&fraction>=0&&fraction<=1);const y=h*(1-fraction),pe=m*g*y,ke=m*g*(h-y);return {y,pe,ke,total:m*g*h,v:Math.sqrt(2*g*(h-y))};}
export function collision(m1,m2,u1,u2,e){check([m1,m2,u1,u2,e],m1>0&&m2>0&&u1>=u2&&e>=0&&e<=1);const P=m1*u1+m2*u2,rel=e*(u1-u2),v1=(P-m2*rel)/(m1+m2),v2=v1+rel;return {v1,v2,P,before:.5*m1*u1*u1+.5*m2*u2*u2,after:.5*m1*v1*v1+.5*m2*v2*v2};}
export function circular(r,v,m){check([r,v,m],r>0&&v>0&&m>0);return {omega:v/r,a:v*v/r,F:m*v*v/r,T:2*Math.PI*r/v};}
export function wave(A,lambda,f,x,t){check([A,lambda,f,x,t],A>=0&&lambda>0&&f>0);return {y:A*Math.sin(2*Math.PI*(x/lambda-f*t)),speed:lambda*f,period:1/f};}
export function ohm(V,R){check([V,R],V>=0&&R>0);return {I:V/R,P:V*V/R};}
export function mirror(i){check([i],i>=0&&i<=90);return {r:i,deviation:180-2*i};}
export function lens(f,u){check([f,u],f>0&&u>0);const q=1/f-1/u;if(Math.abs(q)<1e-12)return {v:null,m:null};const v=1/q;return {v,m:-v/u};}
