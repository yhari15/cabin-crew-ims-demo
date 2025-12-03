// Mock data for Cabin Crew App - Flight AA202 (Chicago to Miami)
// Vital signs data sourced from:
// - Johns Hopkins Medicine: https://www.hopkinsmedicine.org/health/conditions-and-diseases/vital-signs-body-temperature-pulse-rate-respiration-rate-blood-pressure
// - MedlinePlus: https://medlineplus.gov/ency/article/002341.htm
// - NCBI StatPearls: https://www.ncbi.nlm.nih.gov/books/NBK553213/

// Normal ranges: HR 60-100 bpm, BP 90/60-120/80 mmHg, RR 12-20 breaths/min, Temp 97.8-99.1°F, SpO2 95-100%

// Helper function to generate vital history (hourly readings for last 6 hours)
const generateVitalHistory = (baseHR, baseBP, baseO2, baseTemp, baseRR, trend = 'stable') => {
  const history = [];
  const now = new Date('2025-12-02T14:30:00');

  for (let i = 6; i >= 0; i--) {
    const timestamp = new Date(now - i * 60 * 60 * 1000);
    let hr = baseHR;
    let systolic = parseInt(baseBP.split('/')[0]);
    let diastolic = parseInt(baseBP.split('/')[1]);
    let o2 = baseO2;
    let temp = baseTemp;
    let rr = baseRR;

    if (trend === 'improving') {
      hr = baseHR + (i * 2);
      systolic = systolic + (i * 3);
      o2 = baseO2 - (i * 1);
      temp = baseTemp + (i * 0.2);
    } else if (trend === 'deteriorating') {
      hr = baseHR - (i * 3);
      systolic = systolic - (i * 2);
      o2 = baseO2 + (i * 1);
      temp = baseTemp - (i * 0.15);
    } else {
      // stable with minor fluctuations
      hr += Math.floor(Math.random() * 4 - 2);
      systolic += Math.floor(Math.random() * 6 - 3);
      diastolic += Math.floor(Math.random() * 4 - 2);
      o2 += Math.floor(Math.random() * 2 - 1);
      temp += (Math.random() * 0.4 - 0.2);
      rr += Math.floor(Math.random() * 2 - 1);
    }

    history.push({
      timestamp: timestamp.toISOString(),
      heartRate: Math.max(40, Math.min(150, hr)),
      bloodPressure: `${Math.max(70, Math.min(180, systolic))}/${Math.max(40, Math.min(110, diastolic))}`,
      oxygenLevel: Math.max(85, Math.min(100, o2)),
      temperature: Math.max(95, Math.min(104, parseFloat(temp.toFixed(1)))),
      respiratoryRate: Math.max(8, Math.min(30, rr))
    });
  }

  return history;
};

export const patients = [
  {
    id: 31,
    name: "Ronald Perez",
    seatNumber: "5A",
    age: 54,
    gender: "Male",
    bloodType: "O+",
    status: "normal",
    allergies: [],
    medications: ["Atorvastatin 20mg"],
    conditions: ["High cholesterol"],
    vitals: {
      heartRate: 75,
      bloodPressure: "123/79",
      oxygenLevel: 98,
      temperature: 98.5,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Maria Perez",
      phone: "+1-555-8901",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(75, "123/79", 98, 98.5, 15, 'stable')
  },
  {
    id: 32,
    name: "Laura Roberts",
    seatNumber: "7B",
    age: 33,
    gender: "Female",
    bloodType: "A-",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 72,
      bloodPressure: "112/70",
      oxygenLevel: 99,
      temperature: 98.2,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Peter Roberts",
      phone: "+1-555-9012",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(72, "112/70", 99, 98.2, 14, 'stable')
  },
  {
    id: 33,
    name: "Kevin Turner",
    seatNumber: "9C",
    age: 61,
    gender: "Male",
    bloodType: "B+",
    status: "monitor",
    allergies: ["Bee stings"],
    medications: ["Ramipril 10mg", "Furosemide 40mg"],
    conditions: ["Congestive heart failure", "Edema"],
    vitals: {
      heartRate: 95,
      bloodPressure: "145/92",
      oxygenLevel: 95,
      temperature: 98.9,
      respiratoryRate: 19,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "monitor"
    },
    emergencyContact: {
      name: "Sharon Turner",
      phone: "+1-555-0123",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(95, "145/92", 95, 98.9, 19, 'stable')
  },
  {
    id: 34,
    name: "Sharon Phillips",
    seatNumber: "11D",
    age: 28,
    gender: "Female",
    bloodType: "AB+",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 71,
      bloodPressure: "114/71",
      oxygenLevel: 99,
      temperature: 98.3,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Andrew Phillips",
      phone: "+1-555-1234",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(71, "114/71", 99, 98.3, 14, 'stable')
  },
  {
    id: 35,
    name: "Jason Campbell",
    seatNumber: "13A",
    age: 45,
    gender: "Male",
    bloodType: "O-",
    status: "normal",
    allergies: ["Pollen"],
    medications: ["Cetirizine 10mg"],
    conditions: ["Allergic rhinitis"],
    vitals: {
      heartRate: 73,
      bloodPressure: "118/75",
      oxygenLevel: 98,
      temperature: 98.4,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Emily Campbell",
      phone: "+1-555-2345",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(73, "118/75", 98, 98.4, 15, 'stable')
  },
  {
    id: 36,
    name: "Michelle Parker",
    seatNumber: "15B",
    age: 37,
    gender: "Female",
    bloodType: "A+",
    status: "monitor",
    allergies: ["Tree nuts"],
    medications: ["EpiPen", "Montelukast 10mg"],
    conditions: ["Severe food allergies", "Asthma"],
    vitals: {
      heartRate: 88,
      bloodPressure: "125/82",
      oxygenLevel: 97,
      temperature: 98.6,
      respiratoryRate: 17,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Ryan Parker",
      phone: "+1-555-3456",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(88, "125/82", 97, 98.6, 17, 'stable')
  },
  {
    id: 37,
    name: "Ryan Evans",
    seatNumber: "17C",
    age: 50,
    gender: "Male",
    bloodType: "B-",
    status: "normal",
    allergies: [],
    medications: ["Aspirin 81mg daily"],
    conditions: ["History of TIA"],
    vitals: {
      heartRate: 76,
      bloodPressure: "122/78",
      oxygenLevel: 98,
      temperature: 98.5,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Christine Evans",
      phone: "+1-555-4567",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(76, "122/78", 98, 98.5, 15, 'stable')
  },
  {
    id: 38,
    name: "Cynthia Edwards",
    seatNumber: "19D",
    age: 42,
    gender: "Female",
    bloodType: "A-",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 70,
      bloodPressure: "116/72",
      oxygenLevel: 99,
      temperature: 98.3,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Timothy Edwards",
      phone: "+1-555-5678",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(70, "116/72", 99, 98.3, 14, 'stable')
  },
  {
    id: 39,
    name: "Gary Collins",
    seatNumber: "21A",
    age: 59,
    gender: "Male",
    bloodType: "O+",
    status: "monitor",
    allergies: ["Morphine"],
    medications: ["Clopidogrel 75mg", "Carvedilol 25mg"],
    conditions: ["Coronary artery disease", "Post-MI"],
    vitals: {
      heartRate: 92,
      bloodPressure: "140/88",
      oxygenLevel: 96,
      temperature: 98.7,
      respiratoryRate: 18,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "monitor"
    },
    emergencyContact: {
      name: "Deborah Collins",
      phone: "+1-555-6789",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(92, "140/88", 96, 98.7, 18, 'stable')
  },
  {
    id: 40,
    name: "Deborah Stewart",
    seatNumber: "23B",
    age: 32,
    gender: "Female",
    bloodType: "AB-",
    status: "normal",
    allergies: ["Latex"],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 74,
      bloodPressure: "115/73",
      oxygenLevel: 99,
      temperature: 98.4,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Matthew Stewart",
      phone: "+1-555-7890",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(74, "115/73", 99, 98.4, 14, 'stable')
  },
  {
    id: 41,
    name: "Jeffrey Sanchez",
    seatNumber: "25C",
    age: 48,
    gender: "Male",
    bloodType: "B+",
    status: "normal",
    allergies: [],
    medications: ["Metformin 1000mg"],
    conditions: ["Type 2 diabetes"],
    vitals: {
      heartRate: 78,
      bloodPressure: "126/80",
      oxygenLevel: 98,
      temperature: 98.5,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Rebecca Sanchez",
      phone: "+1-555-8901",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(78, "126/80", 98, 98.5, 15, 'stable')
  },
  {
    id: 42,
    name: "Rebecca Morris",
    seatNumber: "27D",
    age: 36,
    gender: "Female",
    bloodType: "A+",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 72,
      bloodPressure: "113/71",
      oxygenLevel: 99,
      temperature: 98.2,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Brian Morris",
      phone: "+1-555-9012",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(72, "113/71", 99, 98.2, 14, 'stable')
  },
  {
    id: 43,
    name: "Scott Rogers",
    seatNumber: "29A",
    age: 52,
    gender: "Male",
    bloodType: "O-",
    status: "normal",
    allergies: ["Sulfa drugs"],
    medications: ["Lisinopril 20mg"],
    conditions: ["Hypertension"],
    vitals: {
      heartRate: 77,
      bloodPressure: "130/82",
      oxygenLevel: 98,
      temperature: 98.6,
      respiratoryRate: 16,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Karen Rogers",
      phone: "+1-555-0123",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(77, "130/82", 98, 98.6, 16, 'stable')
  },
  {
    id: 44,
    name: "Stephanie Reed",
    seatNumber: "31B",
    age: 30,
    gender: "Female",
    bloodType: "B-",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 71,
      bloodPressure: "110/68",
      oxygenLevel: 99,
      temperature: 98.1,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Daniel Reed",
      phone: "+1-555-1234",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(71, "110/68", 99, 98.1, 14, 'stable')
  },
  {
    id: 45,
    name: "Raymond Cook",
    seatNumber: "3C",
    age: 55,
    gender: "Male",
    bloodType: "AB+",
    status: "monitor",
    allergies: ["Penicillin"],
    medications: ["Diltiazem 180mg", "Digoxin 0.25mg"],
    conditions: ["Atrial fibrillation", "Hypertension"],
    vitals: {
      heartRate: 96,
      bloodPressure: "148/90",
      oxygenLevel: 96,
      temperature: 98.8,
      respiratoryRate: 18,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "monitor"
    },
    emergencyContact: {
      name: "Gloria Cook",
      phone: "+1-555-2345",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(96, "148/90", 96, 98.8, 18, 'stable')
  },
  {
    id: 46,
    name: "Carolyn Morgan",
    seatNumber: "6D",
    age: 41,
    gender: "Female",
    bloodType: "A+",
    status: "normal",
    allergies: ["Shellfish"],
    medications: ["Synthroid 75mcg"],
    conditions: ["Hypothyroidism"],
    vitals: {
      heartRate: 73,
      bloodPressure: "117/74",
      oxygenLevel: 98,
      temperature: 98.4,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Gregory Morgan",
      phone: "+1-555-3456",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(73, "117/74", 98, 98.4, 15, 'stable')
  },
  {
    id: 47,
    name: "Gregory Bell",
    seatNumber: "8A",
    age: 44,
    gender: "Male",
    bloodType: "O+",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 69,
      bloodPressure: "114/70",
      oxygenLevel: 99,
      temperature: 98.2,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Pamela Bell",
      phone: "+1-555-4567",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(69, "114/70", 99, 98.2, 14, 'stable')
  },
  {
    id: 48,
    name: "Pamela Bailey",
    seatNumber: "10B",
    age: 38,
    gender: "Female",
    bloodType: "B+",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 75,
      bloodPressure: "119/76",
      oxygenLevel: 99,
      temperature: 98.3,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Samuel Bailey",
      phone: "+1-555-5678",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(75, "119/76", 99, 98.3, 14, 'stable')
  },
  {
    id: 49,
    name: "Dennis Rivera",
    seatNumber: "12C",
    age: 63,
    gender: "Male",
    bloodType: "A-",
    status: "normal",
    allergies: [],
    medications: ["Metoprolol 100mg", "Rosuvastatin 20mg"],
    conditions: ["Hypertension", "High cholesterol"],
    vitals: {
      heartRate: 74,
      bloodPressure: "132/80",
      oxygenLevel: 98,
      temperature: 98.5,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Virginia Rivera",
      phone: "+1-555-6789",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(74, "132/80", 98, 98.5, 15, 'stable')
  },
  {
    id: 50,
    name: "Carol Cooper",
    seatNumber: "14D",
    age: 35,
    gender: "Female",
    bloodType: "O-",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 72,
      bloodPressure: "112/70",
      oxygenLevel: 99,
      temperature: 98.2,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Joshua Cooper",
      phone: "+1-555-7890",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(72, "112/70", 99, 98.2, 14, 'stable')
  },
  {
    id: 51,
    name: "Henry Richardson",
    seatNumber: "16A",
    age: 49,
    gender: "Male",
    bloodType: "AB-",
    status: "normal",
    allergies: [],
    medications: ["Omeprazole 40mg"],
    conditions: ["GERD"],
    vitals: {
      heartRate: 76,
      bloodPressure: "121/78",
      oxygenLevel: 98,
      temperature: 98.4,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Donna Richardson",
      phone: "+1-555-8901",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(76, "121/78", 98, 98.4, 15, 'stable')
  },
  {
    id: 52,
    name: "Donna Cox",
    seatNumber: "18B",
    age: 46,
    gender: "Female",
    bloodType: "A+",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 73,
      bloodPressure: "116/73",
      oxygenLevel: 99,
      temperature: 98.3,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Carl Cox",
      phone: "+1-555-9012",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(73, "116/73", 99, 98.3, 14, 'stable')
  },
  {
    id: 53,
    name: "Carl Howard",
    seatNumber: "20C",
    age: 57,
    gender: "Male",
    bloodType: "B-",
    status: "normal",
    allergies: [],
    medications: ["Tamsulosin 0.4mg"],
    conditions: ["BPH"],
    vitals: {
      heartRate: 75,
      bloodPressure: "124/79",
      oxygenLevel: 98,
      temperature: 98.5,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Ruth Howard",
      phone: "+1-555-0123",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(75, "124/79", 98, 98.5, 15, 'stable')
  },
  {
    id: 54,
    name: "Joyce Ward",
    seatNumber: "22D",
    age: 39,
    gender: "Female",
    bloodType: "O+",
    status: "normal",
    allergies: ["Dust mites"],
    medications: ["Fluticasone nasal spray"],
    conditions: ["Allergic rhinitis"],
    vitals: {
      heartRate: 71,
      bloodPressure: "115/72",
      oxygenLevel: 99,
      temperature: 98.3,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Larry Ward",
      phone: "+1-555-1234",
      relationship: "Husband"
    },
    vitalHistory: generateVitalHistory(71, "115/72", 99, 98.3, 14, 'stable')
  },
  {
    id: 55,
    name: "Larry Torres",
    seatNumber: "24A",
    age: 43,
    gender: "Male",
    bloodType: "A-",
    status: "normal",
    allergies: [],
    medications: [],
    conditions: [],
    vitals: {
      heartRate: 70,
      bloodPressure: "118/74",
      oxygenLevel: 99,
      temperature: 98.2,
      respiratoryRate: 14,
      lastUpdated: "2025-12-02T14:30:00",
      trend: "stable"
    },
    emergencyContact: {
      name: "Angela Torres",
      phone: "+1-555-2345",
      relationship: "Wife"
    },
    vitalHistory: generateVitalHistory(70, "118/74", 99, 98.2, 14, 'stable')
  }
];

// Pilot data with actigraph and fatigue monitoring for Flight AA202
export const pilots = [
  {
    id: "P003",
    name: "Captain Robert Johnson",
    flightId: "AA202",
    role: "Captain",
    licenseNumber: "ATP-345678",
    status: "monitor",
    vitals: {
      heartRate: 82,
      bloodPressure: "128/82",
      oxygenLevel: 97,
      temperature: 98.6,
      respiratoryRate: 16,
      lastUpdated: "2025-12-02T14:30:00"
    },
    actigraphData: {
      currentActivity: 38,
      alertnessLevel: 72, // Below optimal threshold
      reactionTime: 340, // milliseconds - slightly elevated
      lastSleepDuration: 5.5, // hours - below recommended 7 hours
      lastSleepQuality: "Fair",
      hoursOnDuty: 5,
      maxDutyHours: 9
    },
    smartEyeData: {
      eyeBlinkRate: 25, // blinks per minute (elevated - possible fatigue)
      gazeDirection: "Forward",
      headPosition: "Slightly down",
      attentionLevel: 78, // percentage - below 80% threshold
      microsleepEvents: 2, // warning sign
      lastCheck: "2025-12-02T14:27:00"
    },
    fatigueWarnings: [
      "Elevated blink rate detected",
      "Attention level below 80%",
      "2 microsleep events in last hour",
      "Sleep duration below recommended"
    ],
    vitalHistory: generateVitalHistory(82, "128/82", 97, 98.6, 16, 'stable')
  },
  {
    id: "P004",
    name: "First Officer Maria Lopez",
    flightId: "AA202",
    role: "First Officer",
    licenseNumber: "ATP-456789",
    status: "normal",
    vitals: {
      heartRate: 70,
      bloodPressure: "116/74",
      oxygenLevel: 98,
      temperature: 98.4,
      respiratoryRate: 15,
      lastUpdated: "2025-12-02T14:30:00"
    },
    actigraphData: {
      currentActivity: 48,
      alertnessLevel: 86,
      reactionTime: 275, // milliseconds
      lastSleepDuration: 7.8, // hours
      lastSleepQuality: "Good",
      hoursOnDuty: 5,
      maxDutyHours: 9
    },
    smartEyeData: {
      eyeBlinkRate: 16, // blinks per minute (normal)
      gazeDirection: "Forward",
      headPosition: "Neutral",
      attentionLevel: 91, // percentage
      microsleepEvents: 0,
      lastCheck: "2025-12-02T14:29:30"
    },
    fatigueWarnings: [],
    vitalHistory: generateVitalHistory(70, "116/74", 98, 98.4, 15, 'stable')
  }
];

export const inventory = [
  {
    id: 1,
    category: "Emergency Equipment",
    item: "Automated External Defibrillator (AED)",
    quantity: 2,
    status: "available",
    location: "Front Galley",
    expiryDate: "2026-08-15",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 2,
    category: "Oxygen & Breathing",
    item: "Emergency Oxygen Tank",
    quantity: 4,
    status: "available",
    location: "Overhead Compartments",
    expiryDate: "2027-03-20",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 3,
    category: "First Aid",
    item: "First Aid Kit - Standard",
    quantity: 6,
    status: "available",
    location: "Multiple Locations",
    expiryDate: "2025-12-31",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 4,
    category: "Medications",
    item: "Epinephrine Auto-Injector",
    quantity: 2,
    status: "low",
    location: "Medical Kit",
    expiryDate: "2025-06-10",
    lastChecked: "2025-11-28",
    inUse: false,
    alert: "Expiring soon - Low stock"
  },
  {
    id: 5,
    category: "Monitoring Devices",
    item: "Blood Pressure Monitor",
    quantity: 2,
    status: "available",
    location: "Medical Kit",
    expiryDate: "N/A",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 6,
    category: "Medications",
    item: "Aspirin 325mg",
    quantity: 50,
    status: "available",
    location: "Medical Kit",
    expiryDate: "2026-02-15",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 7,
    category: "Medications",
    item: "Nitroglycerin Tablets",
    quantity: 25,
    status: "available",
    location: "Medical Kit",
    expiryDate: "2025-09-30",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 8,
    category: "First Aid",
    item: "Bandages & Gauze",
    quantity: 100,
    status: "available",
    location: "First Aid Kits",
    expiryDate: "2026-12-31",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 9,
    category: "Monitoring Devices",
    item: "Pulse Oximeter",
    quantity: 3,
    status: "available",
    location: "Medical Kit",
    expiryDate: "N/A",
    lastChecked: "2025-11-28",
    inUse: false
  },
  {
    id: 10,
    category: "Medications",
    item: "Antihistamine (Diphenhydramine)",
    quantity: 30,
    status: "available",
    location: "Medical Kit",
    expiryDate: "2026-05-20",
    lastChecked: "2025-11-28",
    inUse: false
  }
];

export const playbooks = [
  {
    id: 1,
    title: "Cardiac Arrest / Chest Pain",
    category: "Critical",
    symptoms: ["chest pain", "cardiac", "heart attack", "unconscious"],
    steps: [
      {
        step: 1,
        title: "Call for Medical Assistance",
        description: "Immediately notify the pilot and request a doctor on board. Contact ground medical team.",
        critical: true
      },
      {
        step: 2,
        title: "Ensure Safety",
        description: "Move patient to a safe area if possible. Clear the area around the patient.",
        critical: true
      },
      {
        step: 3,
        title: "Check Responsiveness",
        description: "Tap shoulders and ask 'Are you okay?' Check for breathing.",
        critical: true
      },
      {
        step: 4,
        title: "Start CPR if Needed",
        description: "If no pulse or breathing, start chest compressions at 100-120 per minute, 2 inches deep.",
        critical: true
      },
      {
        step: 5,
        title: "Use AED",
        description: "Retrieve AED from front galley. Follow voice instructions. Ensure no one is touching patient when analyzing/shocking.",
        critical: true
      },
      {
        step: 6,
        title: "Administer Aspirin (if conscious)",
        description: "Give 160-325mg aspirin if patient is conscious and not allergic. Have them chew it.",
        critical: false
      },
      {
        step: 7,
        title: "Monitor Vitals",
        description: "Continuously monitor pulse, breathing, and consciousness until medical help arrives.",
        critical: true
      }
    ]
  },
  {
    id: 2,
    title: "Respiratory Distress / Asthma Attack",
    category: "High Priority",
    symptoms: ["difficulty breathing", "asthma", "wheezing", "shortness of breath"],
    steps: [
      {
        step: 1,
        title: "Calm the Patient",
        description: "Keep patient calm. Anxiety can worsen breathing difficulty.",
        critical: true
      },
      {
        step: 2,
        title: "Position Patient",
        description: "Help patient sit upright. This makes breathing easier.",
        critical: true
      },
      {
        step: 3,
        title: "Loosen Clothing",
        description: "Loosen tight clothing around neck and chest.",
        critical: false
      },
      {
        step: 4,
        title: "Assist with Inhaler",
        description: "If patient has inhaler, assist them in using it. Typically 2 puffs.",
        critical: true
      },
      {
        step: 5,
        title: "Provide Oxygen",
        description: "Administer supplemental oxygen if available. Use oxygen mask from overhead compartment.",
        critical: true
      },
      {
        step: 6,
        title: "Monitor Vitals",
        description: "Check oxygen saturation with pulse oximeter. Monitor breathing rate.",
        critical: true
      },
      {
        step: 7,
        title: "Contact Medical Team",
        description: "If symptoms don't improve in 5-10 minutes, contact ground medical team immediately.",
        critical: true
      }
    ]
  },
  {
    id: 3,
    title: "Allergic Reaction / Anaphylaxis",
    category: "Critical",
    symptoms: ["allergic reaction", "swelling", "hives", "difficulty breathing", "anaphylaxis"],
    steps: [
      {
        step: 1,
        title: "Identify Allergen",
        description: "Ask patient what they ate or came in contact with. Remove allergen if possible.",
        critical: true
      },
      {
        step: 2,
        title: "Assess Severity",
        description: "Check for swelling of face/throat, difficulty breathing, rapid heartbeat, or drop in blood pressure.",
        critical: true
      },
      {
        step: 3,
        title: "Administer Epinephrine (Severe Cases)",
        description: "If signs of anaphylaxis (severe reaction), use EpiPen immediately. Inject into outer thigh.",
        critical: true
      },
      {
        step: 4,
        title: "Position Patient",
        description: "Lay patient flat and elevate legs (unless breathing difficulty - then sit upright).",
        critical: true
      },
      {
        step: 5,
        title: "Give Antihistamine",
        description: "Administer oral antihistamine (Benadryl/Diphenhydramine) 25-50mg.",
        critical: false
      },
      {
        step: 6,
        title: "Monitor Closely",
        description: "Watch for worsening symptoms. Second dose of epinephrine may be needed in 5-15 minutes.",
        critical: true
      },
      {
        step: 7,
        title: "Contact Medical Team",
        description: "Immediately contact ground medical team. Consider flight diversion for severe cases.",
        critical: true
      }
    ]
  },
  {
    id: 4,
    title: "Seizure",
    category: "High Priority",
    symptoms: ["seizure", "convulsion", "shaking", "loss of consciousness"],
    steps: [
      {
        step: 1,
        title: "Protect from Injury",
        description: "Move objects away from patient. Do NOT restrain them.",
        critical: true
      },
      {
        step: 2,
        title: "Cushion Head",
        description: "Place something soft under their head (pillow, blanket, jacket).",
        critical: true
      },
      {
        step: 3,
        title: "Turn on Side",
        description: "After seizure stops, turn patient on their side to keep airway clear.",
        critical: true
      },
      {
        step: 4,
        title: "Do NOT",
        description: "Do NOT put anything in their mouth. Do NOT give food or water immediately after.",
        critical: true
      },
      {
        step: 5,
        title: "Time the Seizure",
        description: "Note duration. Seizures lasting more than 5 minutes are medical emergencies.",
        critical: true
      },
      {
        step: 6,
        title: "Stay with Patient",
        description: "Remain with patient until fully conscious. They may be confused.",
        critical: true
      },
      {
        step: 7,
        title: "Seek Medical Help",
        description: "Contact medical team, especially if: first seizure, lasts >5 min, multiple seizures, or patient is injured.",
        critical: true
      }
    ]
  },
  {
    id: 5,
    title: "Hypoglycemia (Low Blood Sugar)",
    category: "Medium Priority",
    symptoms: ["diabetic", "low blood sugar", "shaking", "confusion", "sweating"],
    steps: [
      {
        step: 1,
        title: "Confirm Symptoms",
        description: "Check for shaking, sweating, confusion, weakness. Ask if patient is diabetic.",
        critical: true
      },
      {
        step: 2,
        title: "Test Blood Sugar (if possible)",
        description: "If patient has glucose meter, check blood sugar level.",
        critical: false
      },
      {
        step: 3,
        title: "Give Sugar (if conscious)",
        description: "Give 15-20g of fast-acting sugar: juice, regular soda, glucose tablets, or sugar packets.",
        critical: true
      },
      {
        step: 4,
        title: "Wait 15 Minutes",
        description: "Have patient rest. Re-check symptoms after 15 minutes.",
        critical: true
      },
      {
        step: 5,
        title: "Repeat if Needed",
        description: "If symptoms persist, give another 15-20g of sugar.",
        critical: false
      },
      {
        step: 6,
        title: "Follow with Snack",
        description: "Once symptoms improve, give a snack with protein and complex carbs.",
        critical: false
      },
      {
        step: 7,
        title: "Monitor Patient",
        description: "Keep monitoring. If unconscious or not improving, contact medical team immediately.",
        critical: true
      }
    ]
  }
];
