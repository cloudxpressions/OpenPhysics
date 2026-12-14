// Lengths on the boards are in cm. The hidden specimen has R = 3 Ω.
// A series resistance of 1 Ω represents the cell and leads.
export const known=[2,3,4,5], gradients=[2,2.5,3], currents=[.3,.4,.5,.6];
export const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
export const wireX=(R,l,swap)=>R*(swap?l/(100-l):(100-l)/l);
export const resistivity=(X,diameterMM,lengthCM)=>X*Math.PI*(diameterMM/2000)**2/(lengthCM/100);
export const field=(I,angle,n=10,r=.15)=>1e6*4*Math.PI*1e-7*n*I/(2*r*Math.tan(Math.abs(angle)*Math.PI/180));
export const diameterReadings=[31,32,33,32,31,33]; // hundredths of a mm after correction
export const targetRows=[8,8,6];
export function observation(id,s){
 const {power,swap,index,pos,fine,aligned}=s;
 if(id===2){
   const current=currents[index];
   const angle=power?Math.atan2((swap?-1:1)*2*Math.PI*current/.15,20)*180/Math.PI:0;
   return {setting:current,angle,needle:angle,ok:power&&aligned&&Math.abs(angle)>=30&&Math.abs(angle)<=60};
 }
 const setting=(id===1?known:gradients)[index];
 const a=swap?3:setting,b=swap?setting:3;
 const f=pos/100;
 // Thevenin voltage across the detector, uniform track. Null independent of sensitivity.
 const delta=id===1?1.5*(a/(a+b)-f): (swap?1.1:1.5)-setting*f;
 const needle=power?Math.max(-1,Math.min(1,delta*(fine?140:2.1))):0;
 const balance=id===1?100*a/(a+b):100*(swap?1.1:1.5)/setting;
 const ok=power&&fine&&Math.abs(pos-balance)<=.050001;
 return {setting,needle:ok?0:needle,ok,delta:power?delta:0};
}
export function reducePairs(id,rows){
 const pairs=[];
 for(const a of rows.filter(r=>!r.swap)){
   const b=rows.find(r=>r.swap&&r.index===a.index);
   if(!b)continue;
   const value=id===1?(wireX(a.setting,a.reading,false)+wireX(b.setting,b.reading,true))/2:
     id===2?field(a.setting,(Math.abs(a.reading)+Math.abs(b.reading))/2):a.reading/b.reading;
   pairs.push({setting:a.setting,value});
 }
 return pairs;
}
