// Tamil Nadu Class XII, Volume I, printed pp. 287–295.
export const lessons=[
 {
  title:['Metre bridge','மீட்டர் சமனச்சுற்று'],unit:['Current electricity','மின்னோட்டவியல்'],pages:'288–290',
  aim:['Find the resistivity of a wire by balancing two arms of a bridge.','சுற்றின் இரு கிளைகளையும் சமப்படுத்திக் கம்பியின் தன்மின்தடையைக் காண்க.'],
  steps:[
    ['Close the key. With the protective resistance in, touch the wire near A and B. Check for opposite deflections.','சாவியை மூடுக. உயர் மின்தடையுடன் A, B முனைகளில் எதிரெதிர் விலக்குகளைச் சரிபார்க்கவும்.'],
    ['Drag the jockey along the ruler. Near zero, switch to fine sensitivity and centre the needle. Record the balance length from A.','தொடுகோலை நகர்த்துக. சுழிக்கு அருகே நுண்ணுணர்வைத் தேர்ந்து முள்ளை மையப்படுத்துக. A இலிருந்து நீளத்தைப் பதிவு செய்க.'],
    ['Open the key before swapping R and X. Repeat both positions for 2, 3, 4 and 5 Ω. Measure the diameter and calculate ρ.','சாவியைத் திறந்து R, X ஐ இடமாற்றுக. 2, 3, 4, 5 Ω ஒவ்வொன்றிற்கும் இரு நிலைகளிலும் அளக்கவும். விட்டத்தை அளந்து ρ கணக்கிடுக.']
  ],
  law:'R/X = ℓ₁/(100 − ℓ₁)  →  X₁ = R(100 − ℓ₁)/ℓ₁ · X₂ = Rℓ₂/(100 − ℓ₂) · ρ = X̄π(d/2)²/L',
  why:['At null the jockey and the middle terminal have equal potential. Resistance along the uniform wire is proportional to length. Average the two orientations to reduce end effects. This ideal model rounds the null to 1 mm.','சமநிலையில் தொடுகோலும் நடு முனையும் சம மின்னழுத்தத்தில் உள்ளன. சீரான கம்பியில் மின்தடை நீளத்திற்கு நேர்விகிதம். இரு நிலைகளின் சராசரி முனைப் பிழையைக் குறைக்கும். இங்கு அளவீடு 1 மி.மீ வரை.']
 },
 {
  title:['Tangent galvanometer','டேன்ஜென்ட் கால்வனோமீட்டர்'],unit:['Magnetism','காந்தவியல்'],pages:'291–293',
  aim:['Measure the horizontal component of Earth’s magnetic field using a circular coil.','வட்டச் சுருளைக் கொண்டு புவியின் காந்தப்புலக் கிடைக்கூறை அளக்கவும்.'],
  steps:[
   ['With the key open, rotate the coil plane to the magnetic meridian (0°). Check the compass zero.','சாவி திறந்திருக்கும்போது சுருளை காந்த வடக்கு–தெற்கு திசையில் (0°) அமைத்து சுழியைச் சரிபார்க்கவும்.'],
   ['Close the key. Read both ends of the compass pointer. Keep deflection between 30° and 60°.','சாவியை மூடி முள்ளின் இரு முனைகளையும் படிக்கவும். விலக்கம் 30° முதல் 60° வரை இருக்க வேண்டும்.'],
   ['Record both current directions for each setting. Use the mean absolute deflection. The ideal pointer ends agree.','ஒவ்வொரு மின்னோட்டத்திற்கும் இரு திசைகளில் பதிவு செய்து விலக்குகளின் தனிமதிப்புச் சராசரியை எடுக்கவும். இங்கு இரு முனைகளின் அளவுகளும் சமம்.']
  ],
  law:'Bcoil = μ₀nI/(2r) · tan θ = Bcoil/BH · BH = μ₀nI/(2r tan θ) · n = 10 · r = 0.15 m',
  why:['After alignment the two fields are perpendicular. The compass follows their vector sum. Reversing current reverses the coil field. The local field is a simulated sample.','சரியாக அமைத்தபின் புலங்கள் செங்குத்தாகும். திசைகாட்டி அவற்றின் தொகுபயன் திசையில் நிற்கும். மின்னோட்டத் திசை மாறினால் சுருள் புலம் மாறும். இங்கு மாதிரிப் புலம் பயன்படுகிறது.']
 },
 {
  title:['Potentiometer','மின்னழுத்தமானி'],unit:['Current electricity','மின்னோட்டவியல்'],pages:'294–295',
  aim:['Compare the EMFs of a Leclanché cell and a Daniell cell by the null method.','லெக்லாஞ்சே மற்றும் டேனியல் மின்கலங்களின் மின்னியக்கு விசைகளை ஒப்பிடுக.'],
  steps:[
   ['Select cell 1. Close the key and test both ends of the uniform 100 cm wire.','மின்கலம் 1 ஐத் தேர்வு செய்து சாவியை மூடி 100 செ.மீ கம்பியின் இரு முனைகளையும் சோதிக்கவும்.'],
   ['Move the jockey to zero, switch to fine sensitivity and record ℓ₁. Select cell 2 at the same drive setting and record ℓ₂.','தொடுகோலை சுழிக்கு நகர்த்தி நுண்ணுணர்வில் ℓ₁ ஐப் பதிவு செய்க. அதே மின்னழுத்தத்தில் கலம் 2 ஐத் தேர்ந்து ℓ₂ ஐப் பதிவு செய்க.'],
   ['Repeat for all three drive voltages. Compare the three ratios, using matched pairs only.','மூன்று மின்னழுத்தங்களுக்கும் மீண்டும் செய்து பொருந்தும் இணைகளின் விகிதங்களை ஒப்பிடுக.']
  ],
  law:'k = V/100 cm · ε₁ = kℓ₁ · ε₂ = kℓ₂ · ε₁/ε₂ = ℓ₁/ℓ₂',
  why:['At balance no current is drawn from the test cell. Changing drive voltage changes the gradient k, which cancels only within a matched pair.','சமநிலையில் சோதனைக் கலத்தில் மின்னோட்டம் இல்லை. மின்னழுத்தச் சரிவு k ஒரே அமைப்பில் எடுத்த இரு அளவுகளின் விகிதத்தில் மட்டுமே நீங்கும்.']
 }
];