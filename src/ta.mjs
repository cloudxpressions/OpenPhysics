const copies=[
 ['ஒளிவிலகலும் அலைமுகப்புகளும்','ஒளிக்கதிருக்குச் செங்குத்தான சமகட்டப் பரப்பே அலைமுகப்பு. கோணங்களைச் செங்குத்துக் கோட்டிலிருந்து அளக்கவும். ஊடகம் மாறும்போது அதிர்வெண் மாறாது.','n₁ = 1.5, n₂ = 1 என வைத்து 42° அருகே முழு அக எதிரொளிப்பைக் காண்க.'],
 ['எறிபொருள் இயக்கம்','காற்றுத்தடை இன்றி கிடைவேகம் மாறாது. செங்குத்து வேகம் ஈர்ப்பால் மாறும்.','30° மற்றும் 60° எறிதூரங்களை ஒப்பிடுக.'],
 ['தனிஊசல்','சிறிய கோணங்களில் அலைவுக்காலம் நீளத்தின் வர்க்கமூலத்திற்கு நேர்விகிதம்.','நீளத்தை நான்கு மடங்காக்குக. காலம் என்னவாகும்?'],
 ['வெக்டர் கூட்டல்','ஒவ்வொரு அச்சிலும் கூறுகளைத் தனித்தனியே கூட்டுக.','சம அளவுள்ள இரு வெக்டர்களை எதிர்த்திசையில் அமைக்கவும்.'],
 ['சீரான முடுக்கம்','திசைவேக வரைபடத்தின் சாய்வே முடுக்கம்.','எதிர்ம முடுக்கத்தில் திசை எப்போது மாறுகிறது?'],
 ['நியூட்டன் விதியும் உராய்வும்','தொகுபயன் விசையே முடுக்கத்தைத் தீர்மானிக்கும்.','பொருள் நகரத் தொடங்கும் வரை விசையை அதிகரிக்கவும்.'],
 ['இயந்திர ஆற்றல்','வீழும்போது நிலை ஆற்றல் இயக்க ஆற்றலாகிறது.','இரு ஆற்றல்களும் சமமாகும் உயரம் என்ன?'],
 ['நேர்கோட்டு மோதல்','வெளிக் கணத்தாக்கு இல்லாதபோது மொத்த உந்தம் மாறாது.','மீட்சிக் குணகத்தை 0 மற்றும் 1 என வைத்து ஒப்பிடுக.'],
 ['சீரான வட்ட இயக்கம்','வேகம் மாறாவிட்டாலும் திசை மாறுவதால் மையநோக்கு முடுக்கம் உண்டு.','வேகத்தை இரட்டிப்பாக்கி விசையை ஒப்பிடுக.'],
 ['குறுக்கலை','துகள்கள் அலை பரவும் திசைக்குச் செங்குத்தாக அதிர்கின்றன.','அலைநீளத்தை இரட்டிப்பாக்கி அதிர்வெண்ணைப் பாதியாக்குக.'],
 ['ஓம் விதி','மாறாத மின்தடையில் மின்னோட்டம் மின்னழுத்தத்திற்கு நேர்விகிதம்.','மின்னழுத்தத்தை இரட்டிப்பாக்கினால் திறன் என்னவாகும்?'],
 ['சமதள ஆடி','படுகோணமும் எதிரொளிப்புக் கோணமும் சமம்.','படுகோணம் 45° எனில் கதிர்களுக்கு இடையே என்ன கோணம்?'],
 ['குவிவில்லை','குவியத்திற்குள் பொருள் இருந்தால் நேரான மாயப்பிம்பம் தோன்றும்.','பொருளை இருமடங்கு குவியத் தொலைவில் வைக்கவும்.']
];
const ids='refraction projectile pendulum vectors kinematics newton-friction energy-fall collisions circular-motion traveling-wave ohms-law plane-mirror convex-lens'.split(' ');
const names='Incidence angle|Medium 1 index|Medium 2 index|Vacuum wavelength|Launch speed|Launch angle|Gravity|Length|Initial angle|Vector A|Vector B|Included angle|Initial velocity|Acceleration|Mass|Applied force|Friction coefficient|Initial height|Mass 1|Mass 2|Initial velocity 1|Initial velocity 2|Restitution|Radius|Speed|Amplitude|Wavelength|Frequency|Voltage|Resistance|Focal length|Object distance|Refraction angle|Critical angle|λ in medium 1|λ in medium 2|Range|Max height|Flight time|Vertical velocity|Period|Angle|Magnitude|X component|Y component|Direction|Time|Displacement|Velocity|Friction|Net force|Potential energy|Kinetic energy|Total energy|Final v₁|Final v₂|Momentum|KE loss|Angular speed|Force|Wave speed|Angular frequency|Current|Power|Reflection angle|Angle between rays|Deviation|Image distance|Magnification|Image type|At infinity|Undefined|Real, inverted|Virtual, upright|No propagating ray|TIR|units'.split('|');
const words='படுகோணம்|ஊடகம் 1 விலகல் எண்|ஊடகம் 2 விலகல் எண்|வெற்றிட அலைநீளம்|தொடக்க வேகம்|எறிகோணம்|ஈர்ப்புமுடுக்கம்|நீளம்|தொடக்கக் கோணம்|வெக்டர் A|வெக்டர் B|இடைக்கோணம்|தொடக்கத் திசைவேகம்|முடுக்கம்|நிறை|செலுத்தும் விசை|உராய்வுக் குணகம்|தொடக்க உயரம்|நிறை 1|நிறை 2|தொடக்க வேகம் 1|தொடக்க வேகம் 2|மீட்சிக் குணகம்|ஆரம்|வேகம்|வீச்சு|அலைநீளம்|அதிர்வெண்|மின்னழுத்தம்|மின்தடை|குவியத் தொலைவு|பொருள் தொலைவு|விலகுகோணம்|எல்லைக் கோணம்|ஊடகம் 1 இல் λ|ஊடகம் 2 இல் λ|எறிதூரம்|உச்ச உயரம்|பறக்கும் நேரம்|செங்குத்து வேகம்|அலைவுக்காலம்|கோணம்|அளவு|X கூறு|Y கூறு|திசை|நேரம்|இடப்பெயர்ச்சி|திசைவேகம்|உராய்வு|தொகுபயன் விசை|நிலை ஆற்றல்|இயக்க ஆற்றல்|மொத்த ஆற்றல்|இறுதி v₁|இறுதி v₂|உந்தம்|இயக்க ஆற்றல் இழப்பு|கோண வேகம்|விசை|அலை வேகம்|கோண அதிர்வெண்|மின்னோட்டம்|திறன்|எதிரொளிப்புக் கோணம்|இடைக்கோணம்|திசைமாற்றம்|பிம்பத் தொலைவு|உருப்பெருக்கம்|பிம்ப வகை|முடிவிலி|வரையறுக்கப்படவில்லை|தலைகீழ் மெய்ப்பிம்பம்|நேரான மாயப்பிம்பம்|பரவும் கதிர் இல்லை|முழு அக எதிரொளிப்பு|அலகுகள்'.split('|');
const tr=s=>words[names.indexOf(s)]??s;
export function translate(l,category){
  const [title,description,activity]=copies[ids.indexOf(l.id)];
  return {title,category,description,activity,notes:description,
    params:l.params.map(p=>({...p,label:tr(p.label),unit:tr(p.unit)})),
    readings:(p,t)=>l.readings(p,t).map(row=>row.map(tr))};
}
