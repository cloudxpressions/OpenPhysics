import {models,lessons} from './models.mjs?v=0.3.1';
// A curriculum-oriented catalog, independent of examination board.
const outline = [
 {title:'01 · Mathematical tools',chapters:[['Units, dimensions & measurement'],['Vectors and scalars','vectors'],['Graphs and calculus']]},
 {title:'02 · Mechanics',chapters:[['Motion in a straight line','kinematics'],['Motion in a plane','projectile'],['Laws of motion','newton-friction','circular-motion'],['Work, energy and power','energy-fall'],['Centre of mass and collisions','collisions'],['Rotational motion'],['Gravitation']]},
 {title:'03 · Matter and thermal physics',chapters:[['Mechanical properties of solids'],['Mechanical properties of fluids'],['Thermal properties of matter'],['Thermodynamics'],['Kinetic theory']]},
 {title:'04 · Oscillations and waves',chapters:[['Oscillations','pendulum'],['Mechanical waves and sound','traveling-wave']]},
 {title:'05 · Electricity',chapters:[['Electric charges and fields'],['Electrostatic potential and capacitance'],['Current electricity','ohms-law']]},
 {title:'06 · Magnetism and induction',chapters:[['Moving charges and magnetism'],['Magnetism and matter'],['Electromagnetic induction'],['Alternating current'],['Electromagnetic waves']]},
 {title:'07 · Optics',chapters:[['Ray optics','refraction','plane-mirror','convex-lens'],['Wave optics']]},
 {title:'08 · Modern physics',chapters:[['Dual nature of radiation and matter'],['Atoms'],['Nuclei'],['Semiconductor electronics']]},
 {title:'09 · Beyond school physics',chapters:[['Special relativity'],['Quantum mechanics'],['Computational physics']]}
];

const tamilTitles = ['கணிதக் கருவிகள்','இயக்கவியல்','பொருளும் வெப்பமும்','அலைவுகளும் அலைகளும்','மின்னியல்','காந்தமும் தூண்டலும்','ஒளியியல்','நவீன இயற்பியல்','மேம்பட்ட இயற்பியல்'];
export function curriculum(ta=false) {
  let i=0;
  return outline.map(({title,chapters},m)=>({
    title:ta?'0'+(m+1)+' · '+tamilTitles[m]:title,
    chapters:chapters.map(([label,...ids])=>{
      const ch=i++;
      return [ta?lessons[ch][0]:label,...ids,...models.filter(row=>row[0]===ch).map(row=>row[1])];
    })
  }));
}
export const modules=curriculum();
