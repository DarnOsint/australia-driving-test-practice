/* ============================================================
   Australian Driving Theory Test Practice — script.js
   50 real road rules questions + quiz engine
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   QUESTION BANK
   states: 'ALL' | 'NSW' | 'VIC' | 'QLD' | 'SA' | 'WA' | 'TAS' | 'NT' | 'ACT'
   ---------------------------------------------------------- */
const ALL_QUESTIONS = [

  /* ===== SPEED LIMITS ===== */
  {
    id: 1,
    states: ['ALL'],
    question: 'What is the default speed limit in built-up areas (urban zones) in Australia when no sign is posted?',
    options: ['40 km/h', '50 km/h', '60 km/h', '70 km/h'],
    correct: 1,
    explanation: 'The default urban speed limit across Australia is 50 km/h unless a different limit is signed. This applies in areas with streetlights set no more than 100 m apart.'
  },
  {
    id: 2,
    states: ['ALL'],
    question: 'What speed limit applies in a school zone when children are present?',
    options: ['25 km/h', '30 km/h', '40 km/h', '50 km/h'],
    correct: 2,
    explanation: 'School zones in all Australian states apply a 40 km/h limit during designated times when children may be present (typically 8–9:30 am and 2:30–4 pm on school days).'
  },
  {
    id: 3,
    states: ['ALL'],
    question: 'On a highway with no speed limit sign posted, what is the typical maximum speed limit?',
    options: ['90 km/h', '100 km/h', '110 km/h', '130 km/h'],
    correct: 1,
    explanation: 'The default open road speed limit is 100 km/h in most Australian states and territories. Some states (e.g. NT on declared roads) allow 130 km/h, but the national default is 100 km/h.'
  },
  {
    id: 4,
    states: ['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'ACT'],
    question: 'You are driving past a stationary emergency vehicle with its lights flashing on the side of the road. What must you do?',
    options: [
      'Maintain your current speed and lane',
      'Slow down to 25 km/h and be prepared to stop',
      'Change to another lane if safe, otherwise slow down significantly — to 40 km/h in NSW/VIC or as signed elsewhere',
      'Sound your horn and continue'
    ],
    correct: 2,
    explanation: 'Australian road rules require you to slow down and, where safe, change lanes away from stationary emergency vehicles with lights flashing. In NSW and VIC the limit is 40 km/h past such vehicles; other states require slowing to a safe speed.'
  },
  {
    id: 5,
    states: ['ALL'],
    question: 'What is the maximum speed limit for a learner driver (L plates) in most Australian states?',
    options: ['80 km/h', '90 km/h', '100 km/h', 'No restriction beyond the posted limit'],
    correct: 2,
    explanation: 'Learner drivers in most states must not exceed 100 km/h regardless of the posted speed limit. They must drive at or below this speed at all times.'
  },

  /* ===== GIVE WAY & INTERSECTIONS ===== */
  {
    id: 6,
    states: ['ALL'],
    question: 'At an uncontrolled intersection (no signs or lights), who must give way?',
    options: [
      'The driver travelling on the narrower road',
      'The driver who arrived last',
      'The driver on the left must give way to the vehicle on the right',
      'The driver travelling fastest must give way'
    ],
    correct: 2,
    explanation: 'At an uncontrolled intersection, you must give way to any vehicle approaching from your right. This is the "give way to the right" rule and applies uniformly across Australia.'
  },
  {
    id: 7,
    states: ['ALL'],
    question: 'You are entering a roundabout. Who do you give way to?',
    options: [
      'Vehicles entering the roundabout from the left',
      'Vehicles already travelling inside the roundabout',
      'Vehicles entering the roundabout from the right',
      'You have right of way as the first to arrive'
    ],
    correct: 1,
    explanation: 'When entering a roundabout you must give way to all vehicles already in the roundabout. You must only enter when there is a safe gap in traffic circulating within the roundabout.'
  },
  {
    id: 8,
    states: ['ALL'],
    question: 'What does a GIVE WAY sign require you to do?',
    options: [
      'Come to a complete stop at the line',
      'Slow down and give way to all vehicles and pedestrians on the road you are entering — stop if necessary',
      'Proceed with caution but you always have priority',
      'Give way only to vehicles on your right'
    ],
    correct: 1,
    explanation: 'A Give Way sign means you must slow down and give way to all vehicles and pedestrians on the road you are entering or crossing. You must stop if necessary to do so safely.'
  },
  {
    id: 9,
    states: ['ALL'],
    question: 'What does a STOP sign require you to do?',
    options: [
      'Slow down to 10 km/h and continue if clear',
      'Come to a complete stop at the stop line, give way to all traffic and pedestrians, then proceed when safe',
      'Stop only if other vehicles are approaching',
      'Give way to vehicles on your right only'
    ],
    correct: 1,
    explanation: 'A Stop sign requires a complete stop at the stop line (or before the intersection if no line is marked). You must remain stopped and give way to all vehicles and pedestrians before proceeding.'
  },
  {
    id: 10,
    states: ['ALL'],
    question: 'When turning right at an intersection, you must give way to:',
    options: [
      'Only oncoming vehicles travelling straight through',
      'Oncoming vehicles going straight, oncoming vehicles turning left, and pedestrians crossing the road you are entering',
      'No one — right-turning vehicles have right of way',
      'Only pedestrians'
    ],
    correct: 1,
    explanation: 'When turning right at an intersection, you must give way to oncoming vehicles going straight through, oncoming vehicles turning left, and pedestrians crossing the road you are turning into.'
  },

  /* ===== MOBILE PHONES ===== */
  {
    id: 11,
    states: ['ALL'],
    question: 'When is it legal to hold a mobile phone while driving in Australia?',
    options: [
      'When you are stopped at traffic lights',
      'When travelling below 20 km/h',
      'Never — it is illegal to hold a mobile phone while driving in all Australian states',
      'When using it as a GPS with the screen visible'
    ],
    correct: 2,
    explanation: 'It is illegal to hold a mobile phone while driving in all Australian states and territories at any time — including when stopped at lights or in traffic. You must use a hands-free, fully mounted device, and learner/provisional drivers may not use phones at all in most states.'
  },
  {
    id: 12,
    states: ['ALL'],
    question: 'Can a driver on a full licence use a mobile phone for calls using a hands-free cradle mounted on the dash?',
    options: [
      'No, mobile phones are banned in all forms while driving',
      'Yes, provided the phone is secured in a commercially designed holder and is not touched while driving',
      'Yes, but only on country roads',
      'Only with an earpiece, not a cradle'
    ],
    correct: 1,
    explanation: 'Full licence holders may use a phone for calls, audio or navigation provided it is in a commercially manufactured holder fixed to the vehicle and the driver does not touch the phone while moving. Learner and provisional drivers are generally banned from all phone use.'
  },

  /* ===== BLOOD ALCOHOL ===== */
  {
    id: 13,
    states: ['ALL'],
    question: 'What is the blood alcohol concentration (BAC) limit for a driver on a full (unrestricted) licence in Australia?',
    options: ['0.00', '0.02', '0.05', '0.08'],
    correct: 2,
    explanation: 'The legal BAC limit for full licence holders in Australia is 0.05. Driving at or above this level is a serious offence. Professional drivers of heavy vehicles, buses and dangerous goods vehicles must be below 0.02 in most states.'
  },
  {
    id: 14,
    states: ['ALL'],
    question: 'What BAC limit applies to learner and provisional (P-plate) drivers?',
    options: ['0.05', '0.02', '0.00', '0.01'],
    correct: 2,
    explanation: 'Learner and provisional drivers must have a BAC of 0.00 — meaning zero alcohol — in all Australian states and territories. Any detectable amount of alcohol is an offence.'
  },

  /* ===== FOLLOWING DISTANCE ===== */
  {
    id: 15,
    states: ['ALL'],
    question: 'What is the minimum safe following distance rule recommended in Australian road rules?',
    options: [
      '1-second rule',
      '2-second rule',
      '3-second rule',
      '4-second rule'
    ],
    correct: 2,
    explanation: 'The 3-second rule is the recommended minimum following distance. Choose a fixed point; when the vehicle ahead passes it, count "one thousand and one, one thousand and two, one thousand and three." If you reach that point before finishing, you are too close. Increase to 4+ seconds in rain.'
  },
  {
    id: 16,
    states: ['ALL'],
    question: 'When following a heavy vehicle (truck/bus) over 7.5 tonnes on a highway, what is the minimum following distance?',
    options: ['3 seconds', '4 seconds', 'At least 60 metres', 'At least 200 metres'],
    correct: 2,
    explanation: 'When travelling behind a heavy vehicle on a highway or freeway, you must keep at least 60 metres behind it (unless overtaking). This ensures adequate stopping distance and visibility.'
  },

  /* ===== OVERTAKING ===== */
  {
    id: 17,
    states: ['ALL'],
    question: 'When overtaking another vehicle, are you allowed to exceed the posted speed limit?',
    options: [
      'Yes, briefly, to complete the overtake quickly',
      'Yes, up to 20 km/h above the limit',
      'No, you must never exceed the speed limit when overtaking',
      'Yes, on country roads only'
    ],
    correct: 2,
    explanation: 'You must never exceed the speed limit when overtaking. If you cannot safely complete the overtake within the speed limit, you must wait for a better opportunity.'
  },
  {
    id: 18,
    states: ['ALL'],
    question: 'On a two-lane road, on which side must you overtake another vehicle?',
    options: [
      'On the left side',
      'On the right side',
      'Either side is acceptable',
      'Only on the left if the other driver signals you to pass'
    ],
    correct: 1,
    explanation: 'In Australia you must overtake on the right side. Overtaking on the left is only permitted if the vehicle ahead is turning right and has signalled, or when traffic in all lanes is moving slowly and traffic in the lane to the left is moving faster.'
  },

  /* ===== SEATBELTS ===== */
  {
    id: 19,
    states: ['ALL'],
    question: 'Seatbelts are compulsory in Australia. Who is responsible for ensuring passengers under 16 are wearing a seatbelt?',
    options: [
      'The passenger themselves',
      'The driver',
      'A parent or guardian only',
      'No one — it is the passenger\'s responsibility regardless of age'
    ],
    correct: 1,
    explanation: 'The driver is legally responsible for ensuring that all passengers under 16 years of age are properly restrained. Adult passengers are responsible for their own seatbelt. Failure to restrain a child results in a fine and demerit points for the driver.'
  },
  {
    id: 20,
    states: ['ALL'],
    question: 'In which situation is a passenger exempt from wearing a seatbelt?',
    options: [
      'When travelling under 30 km/h',
      'When seated in the rear of a taxi',
      'When a medical certificate exempts them on specific medical grounds',
      'Never — seatbelts are compulsory for all occupants at all times'
    ],
    correct: 2,
    explanation: 'An exemption applies when a medical practitioner certifies that a person cannot wear a seatbelt for specific medical reasons. A valid exemption certificate must be carried in the vehicle. Some very old vehicles pre-dating seatbelt laws may also be exempt.'
  },

  /* ===== STOPPING DISTANCES ===== */
  {
    id: 21,
    states: ['ALL'],
    question: 'Approximately how far does it take to stop a passenger car travelling at 60 km/h on dry road?',
    options: ['About 20 metres', 'About 35 metres', 'About 45 metres', 'About 70 metres'],
    correct: 2,
    explanation: 'At 60 km/h, a car requires approximately 45 metres to stop — this includes about 1 second (17 m) of reaction distance and about 28 m of braking distance. Wet roads, worn tyres or fatigue all significantly increase stopping distance.'
  },
  {
    id: 22,
    states: ['ALL'],
    question: 'If you double your speed from 50 km/h to 100 km/h, how does your braking distance change?',
    options: [
      'It doubles',
      'It triples',
      'It quadruples (4 times longer)',
      'It increases by 50%'
    ],
    correct: 2,
    explanation: 'Braking distance increases with the square of speed. Doubling your speed quadruples the braking distance. This is why speed is such a critical factor in crash severity.'
  },

  /* ===== ROUNDABOUTS ===== */
  {
    id: 23,
    states: ['ALL'],
    question: 'You are in the right lane of a roundabout. Which direction(s) can you exit?',
    options: [
      'Left turn only',
      'Straight ahead or right only',
      'Any direction, but you must use appropriate signals',
      'Right turn only'
    ],
    correct: 2,
    explanation: 'In a multi-lane roundabout the right lane is typically used for turning right or going straight (depending on lane markings). Always signal your exit intention. Follow any lane arrows marked on the road.'
  },
  {
    id: 24,
    states: ['ALL'],
    question: 'When exiting a roundabout, when must you signal?',
    options: [
      'You do not need to signal when exiting a roundabout',
      'Signal left as you pass the exit before the one you intend to take',
      'Signal right throughout your time in the roundabout',
      'Only signal if other vehicles are waiting to enter'
    ],
    correct: 1,
    explanation: 'You must signal left as you approach the exit before the one you intend to take, indicating to waiting drivers that you are about to leave the roundabout. Signalling helps prevent collisions.'
  },

  /* ===== SCHOOL ZONES ===== */
  {
    id: 25,
    states: ['NSW'],
    question: 'In New South Wales, school zones apply at what times on school days?',
    options: [
      '7:30–9:00 am and 2:00–4:00 pm',
      '8:00–9:30 am and 2:30–4:00 pm',
      '7:30–9:30 am and 2:00–3:30 pm',
      '8:00–9:00 am and 3:00–4:30 pm'
    ],
    correct: 1,
    explanation: 'In NSW school zones operate 8:00–9:30 am and 2:30–4:00 pm on school days. The 40 km/h limit applies during these times whenever children may be present.'
  },
  {
    id: 26,
    states: ['VIC'],
    question: 'In Victoria, when is the 40 km/h school zone speed limit in effect?',
    options: [
      'All day every weekday during school terms',
      '8:00–9:30 am and 2:30–4:00 pm on school days',
      'Whenever the variable speed limit signs are displaying 40 km/h',
      '7:00 am to 7:00 pm on weekdays'
    ],
    correct: 2,
    explanation: 'Victoria uses variable speed limit signs in school zones. The 40 km/h limit applies when the signs are illuminated and flashing — this means the restriction is active. Outside those hours, the signs are dark and the normal speed limit applies.'
  },

  /* ===== PARKING ===== */
  {
    id: 27,
    states: ['ALL'],
    question: 'How close to an intersection may you park in a built-up area?',
    options: ['5 metres', '10 metres', '15 metres', '20 metres'],
    correct: 1,
    explanation: 'You must not park within 10 metres of an intersection in a built-up area (20 metres if there is no traffic island). This ensures adequate sight lines for drivers at the intersection.'
  },
  {
    id: 28,
    states: ['ALL'],
    question: 'How close to a fire hydrant may you park?',
    options: ['1 metre', '3 metres', '5 metres', '10 metres'],
    correct: 1,
    explanation: 'You must not park within 3 metres of a fire hydrant. Emergency vehicles must be able to access hydrants quickly. The hydrant may not be clearly visible so check both sides of your intended parking spot.'
  },
  {
    id: 29,
    states: ['ALL'],
    question: 'You want to park on a two-way street. On which side of the road must you park?',
    options: [
      'Either side is fine',
      'On the left side, in the direction of traffic',
      'On the right side facing oncoming traffic',
      'Any side as long as you turn on hazard lights'
    ],
    correct: 1,
    explanation: 'You must park on the left side of a two-way road, in the direction of traffic flow. Parking on the right facing oncoming traffic is illegal and dangerous.'
  },

  /* ===== ROAD SIGNS ===== */
  {
    id: 30,
    states: ['ALL'],
    question: 'A white diamond-shaped sign with a black centre diamond means:',
    options: [
      'No overtaking ahead',
      'Give way at the intersection ahead',
      'You are on a priority road and have right of way at the intersection',
      'Shared zone ahead'
    ],
    correct: 2,
    explanation: 'The priority vehicle sign (white diamond with black inner diamond) indicates that drivers on that road have priority at the upcoming intersection. Cross-traffic must give way to you.'
  },
  {
    id: 31,
    states: ['ALL'],
    question: 'What does a red circle with a number inside (e.g., "60") on a white background indicate?',
    options: [
      'Recommended speed',
      'Maximum speed limit — you must not exceed this speed',
      'Minimum speed limit',
      'End of speed restriction'
    ],
    correct: 1,
    explanation: 'A speed limit sign (red-bordered circle, white background, black numeral) indicates the maximum speed permitted. You must not exceed this limit under any normal circumstances.'
  },
  {
    id: 32,
    states: ['ALL'],
    question: 'What does a yellow/orange triangular warning sign generally indicate?',
    options: [
      'A mandatory instruction you must follow',
      'A hazard or change in road conditions ahead — proceed with caution',
      'The end of a restriction',
      'Priority road begins here'
    ],
    correct: 1,
    explanation: 'Yellow/orange triangular signs are warning signs. They alert you to potential hazards or changes in road conditions ahead — such as bends, dips, merging traffic, or animals on the road. You should reduce speed and proceed with caution.'
  },

  /* ===== MERGING ===== */
  {
    id: 33,
    states: ['ALL'],
    question: 'Two lanes merge into one and there is no broken line marking who has priority. Who must give way?',
    options: [
      'The vehicle on the right gives way',
      'The vehicle on the left gives way',
      'The vehicle that is behind gives way — the vehicle ahead has right of way regardless of lane',
      'Both drivers must stop and negotiate'
    ],
    correct: 2,
    explanation: 'When two lanes merge into one with no line markings or signs, the vehicle that is behind must give way to the vehicle ahead. This "ahead gives way" rule applies when the lanes converge to a point with no painted priority.'
  },
  {
    id: 34,
    states: ['ALL'],
    question: 'When merging onto a freeway from an on-ramp, who must give way?',
    options: [
      'Vehicles already on the freeway must give way to merging traffic',
      'The merging vehicle must give way to vehicles already on the freeway',
      'It depends on who is moving faster',
      'Whoever reaches the merge point first has right of way'
    ],
    correct: 1,
    explanation: 'Vehicles joining a freeway from an on-ramp must give way to vehicles already travelling on the freeway. You must adjust your speed to find a safe gap before merging.'
  },

  /* ===== EMERGENCY VEHICLES ===== */
  {
    id: 35,
    states: ['ALL'],
    question: 'An ambulance with flashing lights and siren is approaching from behind. What must you do?',
    options: [
      'Accelerate to stay ahead of it',
      'Brake suddenly and stop wherever you are',
      'Move to the left as far as practicable and stop — allow it to pass',
      'Continue at the same speed and let it go around you'
    ],
    correct: 2,
    explanation: 'You must move as far left as safe and stop to allow emergency vehicles with lights and sirens to pass. Do not enter intersections to make way — wait until it is safe. Failing to give way to an emergency vehicle is a serious offence.'
  },

  /* ===== FLASHING LIGHTS ===== */
  {
    id: 36,
    states: ['ALL'],
    question: 'A flashing yellow traffic light means:',
    options: [
      'Stop — treat it as a red light',
      'Proceed with caution — slow down and be prepared to give way',
      'Speed up to clear the intersection before it turns red',
      'The lights are broken — u-turn immediately'
    ],
    correct: 1,
    explanation: 'A flashing yellow light is a warning. You must slow down and proceed with caution, being prepared to give way to pedestrians and other vehicles. It does not require a full stop unless it is unsafe to proceed.'
  },
  {
    id: 37,
    states: ['ALL'],
    question: 'At an intersection with a flashing red traffic light, what must you do?',
    options: [
      'Treat it as a Give Way sign',
      'Treat it as a Stop sign — come to a complete stop and give way before proceeding',
      'Proceed with caution without stopping',
      'Wait for the light to turn green'
    ],
    correct: 1,
    explanation: 'A flashing red light must be treated the same as a Stop sign. You must stop completely at the line, give way to all traffic and pedestrians, and only proceed when it is safe.'
  },

  /* ===== BAC / DRUGS ===== */
  {
    id: 38,
    states: ['ALL'],
    question: 'Drug driving is tested in Australia using:',
    options: [
      'Blood tests only',
      'Urine tests at the roadside',
      'Roadside oral fluid (saliva) tests screening for THC, MDMA, methamphetamine and cocaine',
      'Breath tests — the same equipment used for alcohol'
    ],
    correct: 2,
    explanation: 'Australian police use roadside saliva (oral fluid) swabs to screen for common illicit drugs including THC (cannabis), MDMA, methamphetamine, and cocaine. A positive result leads to a secondary confirmatory test. It is an offence to drive with any detectable amount of these substances in your oral fluid.'
  },

  /* ===== DEMERIT POINTS ===== */
  {
    id: 39,
    states: ['NSW'],
    question: 'In New South Wales, how many demerit points does a full licence holder accumulate before their licence is suspended?',
    options: ['8 points', '12 points', '13 points', '15 points'],
    correct: 2,
    explanation: 'In NSW a full licence holder accrues demerit points over a 3-year rolling period. Reaching 13 or more points triggers a licence suspension. Provisional licence holders have lower thresholds (4 points for P1, 7 for P2).'
  },
  {
    id: 40,
    states: ['VIC'],
    question: 'In Victoria, how many demerit points does a full licence holder acculate before facing suspension?',
    options: ['8 points', '12 points', '14 points', '15 points'],
    correct: 1,
    explanation: 'In Victoria, a full licence holder who accrues 12 or more demerit points within a 3-year period will be notified and may face suspension. Probationary licence holders are suspended at 5 points.'
  },

  /* ===== ROAD MARKINGS ===== */
  {
    id: 41,
    states: ['ALL'],
    question: 'What does a continuous (unbroken) white centre line on a two-lane road mean?',
    options: [
      'You may cross it to overtake if safe',
      'It is a lane divider — crossing is permitted at any time',
      'You must not cross or straddle the line',
      'It marks the edge of the road'
    ],
    correct: 2,
    explanation: 'A continuous (unbroken) white or yellow centre line must not be crossed or straddled. It indicates that overtaking or turning across the line is prohibited due to restricted sight distance or other hazard.'
  },
  {
    id: 42,
    states: ['ALL'],
    question: 'What does a broken white centre line indicate?',
    options: [
      'No overtaking permitted',
      'You may cross it to overtake or turn, when safe to do so',
      'It marks the edge of the sealed road',
      'The road is about to narrow'
    ],
    correct: 1,
    explanation: 'A broken (dashed) white centre line indicates that you may cross it to overtake or turn, provided it is safe to do so. You must still ensure there is no oncoming traffic and you have a clear sight distance to complete the manoeuvre safely.'
  },

  /* ===== TOWING & LOADING ===== */
  {
    id: 43,
    states: ['ALL'],
    question: 'What is the maximum speed for a vehicle towing a caravan or trailer when the towing vehicle\'s speed limit is 110 km/h?',
    options: ['80 km/h', '90 km/h', '100 km/h', '110 km/h'],
    correct: 2,
    explanation: 'Vehicles towing a caravan or trailer are generally limited to 100 km/h in most Australian states, even where the road limit is higher. Check your state rules as some states permit higher limits for certain combinations.'
  },

  /* ===== FATIGUE ===== */
  {
    id: 44,
    states: ['ALL'],
    question: 'How long should you drive before taking a rest break to combat fatigue on long trips?',
    options: [
      'Every 4 hours',
      'Every 3 hours or 300 km',
      'Every 2 hours or 200 km, whichever comes first',
      'Whenever you feel tired'
    ],
    correct: 2,
    explanation: 'Australian road safety authorities recommend stopping every 2 hours or every 200 km, whichever comes first. Fatigue is a major cause of crashes on country roads. Take a 15-minute break, get out of the car, and if very tired, have a short sleep before continuing.'
  },

  /* ===== HEADLIGHTS ===== */
  {
    id: 45,
    states: ['ALL'],
    question: 'When must you switch from high beam to low beam headlights when approaching an oncoming vehicle?',
    options: [
      'When within 500 metres',
      'When within 200 metres',
      'When within 100 metres',
      'Only when flashed by the oncoming driver'
    ],
    correct: 1,
    explanation: 'You must switch from high beam to low beam when an oncoming vehicle is within 200 metres, and when following a vehicle within 200 metres. Failing to dip can blind other drivers and cause accidents.'
  },
  {
    id: 46,
    states: ['ALL'],
    question: 'When must you turn on your headlights?',
    options: [
      'Only at night',
      'From 30 minutes after sunset until 30 minutes before sunrise, and whenever visibility is reduced (rain, fog, dust)',
      'Whenever the sun is below the horizon',
      'Only in tunnels'
    ],
    correct: 1,
    explanation: 'Headlights must be on from 30 minutes after sunset to 30 minutes before sunrise, and any time visibility is reduced to the point where you cannot see clearly (e.g., rain, fog, smoke, dust). You must also use headlights in tunnels.'
  },

  /* ===== PEDESTRIANS ===== */
  {
    id: 47,
    states: ['ALL'],
    question: 'A pedestrian is crossing at a marked pedestrian crossing (zebra crossing) — there are no traffic lights. What must you do?',
    options: [
      'Give way to the pedestrian only if they are already on your side of the road',
      'Sound your horn to warn them and continue',
      'Give way to any pedestrian on or entering the crossing',
      'Only give way if a school patrol is operating'
    ],
    correct: 2,
    explanation: 'At a marked pedestrian crossing (zebra crossing) with no lights, you must give way to any pedestrian who is on or entering the crossing. You must wait until the pedestrian has completely crossed before proceeding.'
  },
  {
    id: 48,
    states: ['ALL'],
    question: 'You are reversing out of a driveway onto a footpath and then a road. Who must you give way to?',
    options: [
      'Only vehicles on the road',
      'Pedestrians on the footpath only',
      'All pedestrians on the footpath and all vehicles on the road',
      'No one — you have right of way when reversing from private property'
    ],
    correct: 2,
    explanation: 'When reversing from a driveway, you must give way to all pedestrians on the footpath and all vehicles on the road. You must stop at each point (footpath edge, then road edge) and give way before proceeding.'
  },

  /* ===== SHARED ZONES & BICYCLE ===== */
  {
    id: 49,
    states: ['ALL'],
    question: 'What is the maximum speed when passing a cyclist on a road without a dividing line in most Australian states?',
    options: [
      '30 km/h',
      '40 km/h',
      'The posted speed limit — no reduction required',
      '60 km/h'
    ],
    correct: 1,
    explanation: 'Under "share the road" rules, drivers must slow to a maximum of 40 km/h when passing a bicycle on a road with no dividing line (or 60 km/h on a road with a dividing line). You must also leave at least 1 metre clearance below 60 km/h and 1.5 metres at higher speeds.'
  },

  /* ===== INSURANCE / REGISTRATION ===== */
  {
    id: 50,
    states: ['ALL'],
    question: 'Compulsory Third Party (CTP) insurance in Australia covers:',
    options: [
      'Damage to your own vehicle',
      'Damage to another person\'s vehicle or property',
      'Personal injury to people injured in a crash involving your vehicle',
      'Both property damage and personal injury'
    ],
    correct: 2,
    explanation: 'CTP (Green Slip in NSW) insurance covers personal injury compensation for people injured or killed in a crash involving your vehicle, including you, your passengers, pedestrians, cyclists and other road users. It does not cover property damage or damage to your own vehicle.'
  },

  /* ===== EXTRA QUESTIONS ===== */
  {
    id: 51,
    states: ['ALL'],
    question: 'What does a "No U-Turn" sign look like?',
    options: [
      'A red circle with a U-shaped arrow crossed out',
      'A yellow triangle with a U-shaped arrow',
      'A blue circle with a U-shaped arrow',
      'A white rectangle with "No U-Turn" text only'
    ],
    correct: 0,
    explanation: 'A No U-Turn sign is a red-bordered circle (like all prohibitory signs) with a U-turn arrow crossed out. Where this sign is posted, making a U-turn is illegal. You may still be able to turn right.'
  },
  {
    id: 52,
    states: ['ALL'],
    question: 'You are driving at night on a country road. A large animal (e.g. kangaroo) appears on the road ahead. What is the recommended action?',
    options: [
      'Swerve sharply into the oncoming lane to avoid it',
      'Brake firmly in a straight line, dip your lights, sound your horn and be prepared to stop — avoid swerving',
      'Speed up to clear the area before the animal moves further',
      'Flash your high beams repeatedly and keep speed'
    ],
    correct: 1,
    explanation: 'Brake firmly in a straight line, sound the horn and dip headlights. Swerving sharply can cause rollovers or head-on collisions, which are often more fatal than hitting the animal. Dipping lights may encourage the animal to move. Always scan roadsides at dawn/dusk/night when animals are most active.'
  },
  {
    id: 53,
    states: ['ALL'],
    question: 'What is the meaning of a "keep left unless overtaking" sign?',
    options: [
      'You must stay in the left lane at all times regardless of speed',
      'You must drive in the left lane except when overtaking a slower vehicle or turning right',
      'You may use the right lane only if the left lane is congested',
      'It applies only to trucks and buses'
    ],
    correct: 1,
    explanation: '"Keep left unless overtaking" signs appear on multi-lane roads and mean you must use the left lane as your default travelling lane. Use the right lane only to overtake another vehicle, then return to the left. On roads with a speed limit above 80 km/h this rule applies automatically without a sign.'
  },
  {
    id: 54,
    states: ['ALL'],
    question: 'What do you do at a pedestrian-operated (push-button) traffic light when the red pedestrian signal comes on while you are already on the crossing?',
    options: [
      'Stop immediately where you are',
      'Continue walking — you should complete crossing if you have already started',
      'Run back to where you came from',
      'Stop and wait on the median strip if one exists'
    ],
    correct: 1,
    explanation: 'If you have already started crossing when the flashing or solid red signal appears, you should continue at a reasonable pace to complete the crossing. The signal is aimed at pedestrians not yet on the crossing, telling them not to start.'
  },
  {
    id: 55,
    states: ['ALL'],
    question: 'What does a yellow (amber) traffic light mean?',
    options: [
      'Speed up to clear the intersection before it turns red',
      'The light is about to turn green — prepare to go',
      'Stop before the stop line if you can do so safely — the light is about to turn red',
      'Give way to pedestrians only'
    ],
    correct: 2,
    explanation: 'A yellow (amber) light means stop before the stop line if it is safe to do so. Only proceed through if you are so close to the stop line that stopping would be dangerous. It is not a signal to accelerate.'
  },
  {
    id: 56,
    states: ['ALL'],
    question: 'What is a "hook turn" and where is it commonly required?',
    options: [
      'A wide right turn used by heavy vehicles only',
      'A U-turn made from the left lane — required at most intersections in Melbourne CBD for non-tram vehicles turning right',
      'Turning left from the far right lane',
      'A turn made by cyclists at roundabouts'
    ],
    correct: 1,
    explanation: 'A hook turn is used at certain intersections in Melbourne CBD where trams run. Vehicles turning right must move to the far left of the intersection, wait until the lights for the cross street turn green, then complete the turn. Signs indicate where hook turns are required.'
  },
  {
    id: 57,
    states: ['ALL'],
    question: 'You approach a railway level crossing with flashing red lights. What must you do?',
    options: [
      'Slow to 10 km/h and cross if no train is visible',
      'Stop before the stop line and wait until the lights stop flashing and it is safe to cross',
      'Sound your horn and proceed with caution',
      'Only stop if you can hear the train approaching'
    ],
    correct: 1,
    explanation: 'Flashing red lights at a railway crossing mean STOP. Stop before the stop line and remain stopped until the lights stop flashing and any boom gates (if present) are fully raised, then check both ways before crossing.'
  },
  {
    id: 58,
    states: ['ALL'],
    question: 'What is the legal minimum tread depth for tyres in most Australian states?',
    options: ['1 mm', '1.5 mm', '3 mm', '5 mm'],
    correct: 1,
    explanation: 'The minimum legal tyre tread depth in Australia is 1.5 mm across the full width of the tread. Tyres below this depth must be replaced. Most safety experts recommend replacing tyres at 3 mm for wet weather performance.'
  },
  {
    id: 59,
    states: ['ALL'],
    question: 'When can you park in front of a driveway that is not your own?',
    options: [
      'Never, unless you have the owner\'s permission — and even then it may obstruct emergency access',
      'For up to 5 minutes while making a delivery',
      'Anytime outside of peak hours',
      'If you remain with the vehicle at all times'
    ],
    correct: 0,
    explanation: 'You must not park in front of someone else\'s driveway. Even with the owner\'s permission, blocking a driveway can obstruct emergency vehicle access and is generally illegal. You can be fined regardless of whether the owner objects.'
  },
  {
    id: 60,
    states: ['ALL'],
    question: 'What must a learner driver display at all times while driving?',
    options: [
      'A yellow "L" plate on the front only',
      'Red "L" plates on both front and rear',
      'Yellow "L" plates on both front and rear',
      'A white "L" plate in the rear window only'
    ],
    correct: 2,
    explanation: 'Learner drivers must display yellow L plates on both the front and rear of the vehicle at all times while driving. The plates must be clearly visible and the correct size. Red plates are used for provisional (P) drivers at certain stages in some states.'
  },
  {
    id: 61,
    states: ['ALL'],
    question: 'What does a "no parking" sign mean?',
    options: [
      'You may not park at any time',
      'You may stop for up to 2 minutes to drop off or pick up passengers, but must not leave the vehicle',
      'You may not stop for any reason at any time',
      'Parking is prohibited only during the hours shown on the sign'
    ],
    correct: 1,
    explanation: '"No Parking" means you may stop to drop off or pick up passengers, but you must not leave the vehicle or wait for longer than 2 minutes. "No Stopping" is a stricter rule that prohibits stopping entirely (except for red lights and other legal requirements).'
  },
  {
    id: 62,
    states: ['ALL'],
    question: 'Who has right of way when a vehicle is making a left turn from a road at the same time as a pedestrian is crossing the road it is turning into?',
    options: [
      'The vehicle turning left',
      'The pedestrian',
      'Whoever arrives at the intersection first',
      'The vehicle if it is moving faster'
    ],
    correct: 1,
    explanation: 'Pedestrians have right of way over a vehicle that is turning at an intersection. You must give way to any pedestrian crossing the road you are turning into, whether at a marked crossing or not.'
  },
  {
    id: 63,
    states: ['QLD'],
    question: 'In Queensland, what is the speed limit in a "shared zone" where pedestrians and vehicles share the same space?',
    options: ['10 km/h', '20 km/h', '40 km/h', '50 km/h'],
    correct: 1,
    explanation: 'In Queensland (and most other Australian states), the speed limit in a shared zone is 10 km/h. Drivers must give way to all pedestrians in a shared zone.'
  },
  {
    id: 64,
    states: ['ALL'],
    question: 'How far from a bus stop must you not park?',
    options: ['5 metres', '10 metres', '20 metres', '30 metres'],
    correct: 2,
    explanation: 'You must not park within 20 metres before a bus stop or within 10 metres after a bus stop (on the same side of the road). This ensures buses can safely pull in and out and passengers can board and alight safely.'
  },
  {
    id: 65,
    states: ['ALL'],
    question: 'What is the minimum age to apply for a learner licence in most Australian states?',
    options: ['14 years', '15 years', '16 years', '17 years'],
    correct: 2,
    explanation: 'The minimum age to apply for a learner licence is 16 years in most Australian states and territories (15 years and 9 months in some states to allow time for a theory test before the 16th birthday). In the NT it is 16 years and 6 months.'
  },
  {
    id: 66,
    states: ['ALL'],
    question: 'In wet or slippery conditions you should:',
    options: [
      'Maintain normal following distance — ABS brakes compensate for slippery roads',
      'Reduce speed, increase following distance to at least 4 seconds, and brake earlier and more gently',
      'Use your hazard lights and maintain normal speed',
      'Change to a lower gear and drive as close to the centre line as possible'
    ],
    correct: 1,
    explanation: 'Wet roads significantly increase stopping distances. Reduce your speed, increase your following distance to at least 4 seconds (double the dry weather distance), and brake gently and early. ABS helps prevent wheel lock-up but does not eliminate the physics of wet roads.'
  },
  {
    id: 67,
    states: ['ALL'],
    question: 'A solid white line along the left edge of the road marks:',
    options: [
      'The centre of the road',
      'A bicycle lane boundary',
      'The left edge of the sealed road surface',
      'A no-overtaking zone'
    ],
    correct: 2,
    explanation: 'A white edge line along the left side of the road marks the outer edge of the sealed roadway. You should not drive to the left of this line except when stopping, pulling over, or entering/exiting driveways.'
  },
  {
    id: 68,
    states: ['ALL'],
    question: 'When are you required to use your indicators (turn signals)?',
    options: [
      'Only when other vehicles are present',
      'When turning, changing lanes, moving from a parked position, doing a U-turn, or entering/exiting a roundabout',
      'Only on high-speed roads',
      'Only at intersections with traffic lights'
    ],
    correct: 1,
    explanation: 'You must signal with indicators whenever you are turning, changing lanes, moving away from the kerb, doing a U-turn, or entering and exiting a roundabout. Signal in good time (at least 3 seconds before the manoeuvre) so other drivers can react.'
  },
  {
    id: 69,
    states: ['ALL'],
    question: 'What should you do if your vehicle breaks down on a freeway?',
    options: [
      'Stop in the nearest lane and turn on hazard lights',
      'Coast to the next exit, even if it means stopping on the freeway temporarily',
      'Move as far left as possible onto the shoulder, turn on hazard lights, get all occupants out via the left door and away from traffic, and call for help',
      'Flag down other motorists by standing in the lane'
    ],
    correct: 2,
    explanation: 'If you break down on a freeway, move onto the left shoulder as far from traffic as possible. Turn on hazard lights. Ensure all passengers exit via the left (kerbside) door and stand well away from traffic behind a barrier if available. Call for assistance and place warning triangles if you have them.'
  },
  {
    id: 70,
    states: ['ALL'],
    question: 'What does it mean when a school bus has its red lights flashing and a STOP sign extended?',
    options: [
      'The bus is about to move — give it space',
      'Children may be crossing the road — you must stop regardless of which direction you are travelling',
      'You must stop only if you are travelling in the same direction as the bus',
      'The bus has a mechanical fault — overtake with care'
    ],
    correct: 1,
    explanation: 'When a school bus has its red lights flashing and the STOP sign extended, children are boarding or alighting and may be crossing the road. You must stop in both directions (unless separated by a median) and must not move until the lights stop flashing.'
  }
];

/* ----------------------------------------------------------
   QUIZ STATE
   ---------------------------------------------------------- */
let selectedState  = 'ALL';
let quizQuestions  = [];
let currentIndex   = 0;
let score          = 0;
let answered       = false;

/* ----------------------------------------------------------
   DOM REFERENCES
   ---------------------------------------------------------- */
const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const endScreen     = document.getElementById('end-screen');

const stateBtns         = document.querySelectorAll('.state-btn');
const selectedStateLabel = document.getElementById('selected-state-label');
const startBtn          = document.getElementById('start-btn');

const questionCounter   = document.getElementById('question-counter');
const quizStateTag      = document.getElementById('quiz-state-tag');
const liveScore         = document.getElementById('live-score');
const liveTotal         = document.getElementById('live-total');
const progressBar       = document.getElementById('progress-bar');
const questionNumberLabel = document.getElementById('question-number-label');
const questionText      = document.getElementById('question-text');
const optionsGrid       = document.getElementById('options-grid');
const feedbackBox       = document.getElementById('feedback-box');
const feedbackVerdict   = document.getElementById('feedback-verdict');
const feedbackExplain   = document.getElementById('feedback-explanation');
const nextBtn           = document.getElementById('next-btn');

const resultIcon        = document.getElementById('result-icon');
const resultTitle       = document.getElementById('result-title');
const resultSubtitle    = document.getElementById('result-subtitle');
const scoreCircle       = document.getElementById('score-circle');
const scoreBig          = document.getElementById('score-big');
const scoreDenom        = document.getElementById('score-denom');
const scorePercent      = document.getElementById('score-percent');
const breakdownEl       = document.getElementById('breakdown');
const retryBtn          = document.getElementById('retry-btn');
const changeStateBtn    = document.getElementById('change-state-btn');

/* ----------------------------------------------------------
   UTILITY FUNCTIONS
   ---------------------------------------------------------- */

/** Fisher-Yates shuffle (returns new shuffled array) */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(screenEl) {
  [startScreen, quizScreen, endScreen].forEach(s => s.classList.remove('active'));
  screenEl.classList.add('active');
}

/** Build quiz question set for the selected state */
function buildQuestionSet(state) {
  let pool = ALL_QUESTIONS.filter(q =>
    q.states.includes('ALL') || q.states.includes(state)
  );
  pool = shuffle(pool);
  // Shuffle answer options while tracking correct answer
  pool = pool.map(q => {
    const letters = ['A', 'B', 'C', 'D'];
    const indices = [0, 1, 2, 3];
    const shuffledIndices = shuffle(indices);
    const newOptions = shuffledIndices.map(i => q.options[i]);
    const newCorrect = shuffledIndices.indexOf(q.correct);
    return { ...q, options: newOptions, correct: newCorrect, shuffledMap: shuffledIndices };
  });
  return pool.slice(0, 50);
}

/* ----------------------------------------------------------
   STATE SELECTION
   ---------------------------------------------------------- */
stateBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    stateBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedState = btn.dataset.state;
    selectedStateLabel.textContent = btn.dataset.state === 'ALL'
      ? 'All States'
      : btn.dataset.state;
  });
});

/* ----------------------------------------------------------
   START QUIZ
   ---------------------------------------------------------- */
startBtn.addEventListener('click', () => {
  quizQuestions = buildQuestionSet(selectedState);
  currentIndex  = 0;
  score         = 0;
  quizStateTag.textContent = selectedState === 'ALL' ? 'All States' : selectedState;
  liveScore.textContent = '0';
  liveTotal.textContent = '0';
  showScreen(quizScreen);
  renderQuestion();
});

/* ----------------------------------------------------------
   RENDER QUESTION
   ---------------------------------------------------------- */
function renderQuestion() {
  answered = false;
  feedbackBox.style.display = 'none';
  feedbackBox.className = 'feedback-box';
  nextBtn.style.display = 'none';

  const q = quizQuestions[currentIndex];
  const total = quizQuestions.length;
  const num   = currentIndex + 1;

  // Topbar
  questionCounter.textContent = `Question ${num} / ${total}`;
  liveTotal.textContent = currentIndex;

  // Progress
  const pct = ((currentIndex) / total) * 100;
  progressBar.style.width = `${pct}%`;

  // Question
  questionNumberLabel.textContent = `Q${num}`;
  questionText.textContent = q.question;

  // Options
  optionsGrid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span class="option-text">${opt}</span>`;
    btn.addEventListener('click', () => handleAnswer(i, btn));
    optionsGrid.appendChild(btn);
  });
}

/* ----------------------------------------------------------
   HANDLE ANSWER
   ---------------------------------------------------------- */
function handleAnswer(chosenIndex, chosenBtn) {
  if (answered) return;
  answered = true;

  const q        = quizQuestions[currentIndex];
  const isCorrect = chosenIndex === q.correct;

  if (isCorrect) {
    score++;
    chosenBtn.classList.add('correct');
    feedbackVerdict.textContent = '✅ Correct!';
    feedbackBox.classList.add('is-correct');
  } else {
    chosenBtn.classList.add('wrong');
    feedbackVerdict.textContent = '❌ Incorrect';
    feedbackBox.classList.add('is-wrong');
    // Reveal the correct option
    const allBtns = optionsGrid.querySelectorAll('.option-btn');
    allBtns[q.correct].classList.add('reveal-correct');
  }

  // Disable all option buttons
  optionsGrid.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

  feedbackExplain.textContent = q.explanation;
  feedbackBox.style.display = 'block';

  // Update live score
  liveScore.textContent = score;
  liveTotal.textContent = currentIndex + 1;

  // Show next button
  nextBtn.style.display = 'block';
  nextBtn.textContent = currentIndex + 1 < quizQuestions.length
    ? 'Next Question →'
    : 'See Results →';
}

/* ----------------------------------------------------------
   NEXT BUTTON
   ---------------------------------------------------------- */
nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < quizQuestions.length) {
    renderQuestion();
    // scroll to top of quiz card
    quizScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    showResults();
  }
});

/* ----------------------------------------------------------
   SHOW RESULTS
   ---------------------------------------------------------- */
function showResults() {
  const total     = quizQuestions.length;
  const pct       = Math.round((score / total) * 100);
  const passed    = score >= 45;   // 45/50 = 90%

  // Icon + title
  resultIcon.textContent = passed ? '🎉' : '📚';
  resultTitle.textContent = passed ? 'Congratulations — You Passed!' : 'Not Quite — Keep Practising!';
  resultTitle.className   = 'result-title ' + (passed ? 'pass' : 'fail');
  resultSubtitle.textContent = passed
    ? 'You met the 90% pass mark. You\'re well prepared for the real test!'
    : `You scored ${score} out of ${total}. You need at least 45 to pass. Review the explanations and try again!`;

  // Circle
  scoreBig.textContent    = score;
  scoreDenom.textContent  = `/${total}`;
  scoreCircle.className   = 'score-circle ' + (passed ? 'pass' : 'fail');

  // Percent
  scorePercent.textContent = `${pct}%`;
  scorePercent.className   = 'score-percent ' + (passed ? 'pass' : 'fail');

  // Breakdown
  const wrong = total - score;
  breakdownEl.innerHTML = `
    <div class="breakdown-item">
      <div class="breakdown-label">Correct</div>
      <div class="breakdown-value green">${score}</div>
    </div>
    <div class="breakdown-item">
      <div class="breakdown-label">Incorrect</div>
      <div class="breakdown-value red">${wrong}</div>
    </div>
    <div class="breakdown-item">
      <div class="breakdown-label">Score</div>
      <div class="breakdown-value">${pct}%</div>
    </div>
    <div class="breakdown-item">
      <div class="breakdown-label">Result</div>
      <div class="breakdown-value ${passed ? 'green' : 'red'}">${passed ? 'PASS' : 'FAIL'}</div>
    </div>
  `;

  showScreen(endScreen);
  endScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ----------------------------------------------------------
   RETRY & CHANGE STATE
   ---------------------------------------------------------- */
retryBtn.addEventListener('click', () => {
  quizQuestions = buildQuestionSet(selectedState);
  currentIndex  = 0;
  score         = 0;
  liveScore.textContent = '0';
  liveTotal.textContent = '0';
  progressBar.style.width = '0%';
  showScreen(quizScreen);
  renderQuestion();
  quizScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

changeStateBtn.addEventListener('click', () => {
  showScreen(startScreen);
  startScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
