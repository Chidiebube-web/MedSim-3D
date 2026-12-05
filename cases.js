window.MEDSIM_DATA = {
    cases: {
      female: {
        gender: 'female',
        name: 'Mrs. Folake Adebayo, 54F',
        meta: 'Hosp #AE-8841 • Triage: RED (Immediate) • Weight: 68kg',
        diagnosisTitle: 'DIAGNOSIS: UROSEPSIS WITH SEPTIC SHOCK',
        skinHex: 0x6b442a,
        gownHex: 0x0284c7,
        presentingComplaint: 'Brought in by her daughter with fever, rigors, and acute confusion.',
        clerkingDialogue: [
          {
            id: 'q_onset',
            speaker: 'Relative (Daughter)',
            question: 'What brought her in today, and when did it start?',
            answer: '"Doctor, it started 3 days ago with painful urination and lower back pain. Since 6 AM today she started shivering violently and talking out of sense."'
          },
          {
            id: 'q_urinary',
            speaker: 'Patient (Mrs. Adebayo)',
            question: 'Do you have pain when passing urine or flank pain?',
            answer: '"Yes... it burns so much... and my left back is throbbing..."'
          },
          {
            id: 'q_pmh',
            speaker: 'Relative (Daughter)',
            question: 'Does she have any medical conditions or take regular drugs?',
            answer: '"She has Type 2 Diabetes and high blood pressure. She takes Metformin and Amlodipine, though she skipped them yesterday because she was vomiting."'
          },
          {
            id: 'q_allergies',
            speaker: 'Relative (Daughter)',
            question: 'Any known drug allergies or reactions to penicillin?',
            answer: '"No, doctor. She has never reacted to any injection or tablet."'
          },
          {
            id: 'q_lastmeal',
            speaker: 'Relative (Daughter)',
            question: 'When did she last eat, drink, or pass urine?',
            answer: '"She only took two sips of water last night, and she hasn\'t passed any urine since yesterday evening."'
          }
        ],
        historyDetails: {
          auscultation: 'Vesicular breath sounds bilaterally; tachypnoeic at 28/min. Heart sounds S1+S2 rapid, no murmurs.',
          abdomen: 'Suprapubic tenderness and marked left renal angle (costovertebral) tenderness. Guarding absent.'
        },
        baselineVitals: {
          hr: 126,
          spo2: 89,
          sbp: 82,
          dbp: 46,
          rr: 28,
          temp: 38.9,
          gcs: 14,
          lactate: 4.8,
          uo: 12
        },
        labsData: {
            fbcPanel: [
              'Hb: 11.4 g/dL | Hct: 34% | Platelets: 118 ×10⁹/L (Thrombocytopenia)',
              'WBC: 22.6 ×10⁹/L (Neutrophils: 89% with toxic granulation)',
              'Na+: 133 mmol/L | K+: 5.1 mmol/L | Urea: 12.4 mmol/L | Creatinine: 176 µmol/L (AKI Stage 2)',
              'CRP: 268 mg/L | INR: 1.4 | Random Blood Glucose: 14.8 mmol/L'
            ],
            urineDip: 'Leukocytes +++, Nitrites POSITIVE, Blood ++, Protein +, Glucose ++, Ketones Trace',
            urineMicroscopy: 'Pus cells > 50/HPF, numerous Gram-negative rods seen on microscopy (MC&S incubated).',
            bloodCulturePositive: 'PRELIMINARY GRAM STAIN (2/2 Bottles): Gram-negative bacilli detected in aerobic & anaerobic bottles (Probable E. coli — sensitivities pending).',
            bloodCultureSterilized: 'PRELIMINARY REPORT: No organisms seen on Gram stain at 24h — culture yield likely suppressed by prior antimicrobial administration.'
          },
          aiFactSheet: {
            patientName: 'Mrs. Folake Adebayo, 54-year-old female',
            accompanyingRelative: 'Bisi (Adult Daughter)',
            chiefComplaint: 'High fever, uncontrollable shivering (rigors), painful urination, left lower back pain, and new confusion since 6:00 AM today.',
            historyOfPresentingIllness: 'Started 3 days ago with burning pain when passing urine (dysuria) and frequent urination. Yesterday she developed dull aching pain in her left lower back/flank and vomited twice. This morning at 6 AM she began shaking violently with chills and became drowsy and disoriented.',
            pertinentNegatives: 'No cough, no shortness of breath prior to today, no chest pain, no diarrhoea, no rash, no recent travel, no head injury.',
            pastMedicalHistory: 'Type 2 Diabetes Mellitus for 8 years, Hypertension for 5 years.',
            drugHistory: 'Metformin 1g BD, Amlodipine 10mg OD. She missed her doses yesterday because of nausea/vomiting. No herbal concoctions or recent antibiotics.',
            allergies: 'No known drug allergies (NKDA).',
            socialAndLastMeal: 'Secondary school teacher, does not smoke or drink alcohol. Last ate pap yesterday morning; only sipped water last night. Has barely passed any dark urine since yesterday afternoon.'
          },
      },
      male: {
        gender: 'male',
        name: 'Mr. Chinedu Okafor, 62M',
        meta: 'Hosp #AE-9104 • Triage: RED (Immediate) • Weight: 76kg',
        diagnosisTitle: 'DIAGNOSIS: SEVERE CAP WITH SEPTIC SHOCK',
        skinHex: 0x5c3820,
        gownHex: 0x0f766e,
        presentingComplaint: 'Brought in by his wife with progressive breathlessness and high fever.',
        clerkingDialogue: [
          {
            id: 'q_onset',
            speaker: 'Patient (Mr. Okafor)',
            question: 'What brought you in today, and how long have you felt like this?',
            answer: '"Five days... bad cough... bringing up rusty brown phlegm... since this morning I can\'t catch my breath..."'
          },
          {
            id: 'q_chestpain',
            speaker: 'Patient (Mr. Okafor)',
            question: 'Does your chest hurt when you cough or breathe in?',
            answer: '"Sharp pain... right side of my ribs... every time I breathe deep..."'
          },
          {
            id: 'q_pmh',
            speaker: 'Relative (Wife)',
            question: 'Any past medical problems, smoking history, or regular medications?',
            answer: '"He has an enlarged prostate on Tamsulosin, and he used to smoke heavily for 20 years before stopping."'
          },
          {
            id: 'q_allergies',
            speaker: 'Relative (Wife)',
            question: 'Is he allergic to any antibiotics or medications?',
            answer: '"No known drug allergies at all."'
          },
          {
            id: 'q_lastmeal',
            speaker: 'Relative (Wife)',
            question: 'When did he last eat or pass urine?',
            answer: '"He hasn\'t eaten since yesterday afternoon and has barely passed any urine today."'
          }
        ],
        historyDetails: {
          auscultation: 'Coarse bronchial breath sounds and crepitations over the right lower zone. Rapid regular tachycardia.',
          abdomen: 'Soft, non-tender. Mildly distended bladder palpable.'
        },
        baselineVitals: {
          hr: 132,
          spo2: 86,
          sbp: 80,
          dbp: 44,
          rr: 32,
          temp: 39.3,
          gcs: 14,
          lactate: 5.2,
          uo: 10
        },
        labsData: {
            fbcPanel: [
              'Hb: 13.1 g/dL | Hct: 39% | Platelets: 142 ×10⁹/L',
              'WBC: 24.8 ×10⁹/L (Neutrophils: 91% with left shift)',
              'Na+: 131 mmol/L (Hyponatraemia) | K+: 4.6 mmol/L | Urea: 11.2 mmol/L | Creatinine: 148 µmol/L',
              'CRP: 310 mg/L | INR: 1.3 | Albumin: 28 g/L'
            ],
            urineDip: 'Leukocytes Negative, Nitrites Negative, Specific Gravity 1.028 (Concentrated)',
            urineMicroscopy: 'No pus cells or organisms seen. Urinary Legionella/Pneumococcal antigen sent.',
            bloodCulturePositive: 'PRELIMINARY GRAM STAIN (2/2 Bottles): Gram-positive lancet-shaped diplococci detected (Probable Streptococcus pneumoniae — sensitivities pending).',
            bloodCultureSterilized: 'PRELIMINARY REPORT: No growth detected — sample drawn after empirical IV antibiotics.'
        },
        aiFactSheet: {
            patientName: 'Mr. Chinedu Okafor, 62-year-old male',
            accompanyingRelative: 'Mrs. Ngozi Okafor (Wife)',
            chiefComplaint: '5-day history of worsening cough with rusty brown phlegm, high fever, sharp right-sided chest pain on breathing, and severe breathlessness today.',
            historyOfPresentingIllness: 'Began 5 days ago with fever, body aches, and a dry cough that turned productive of thick rusty-brown sputum 3 days ago. Developed sharp right-sided rib pain when breathing in deeply or coughing. Today he became severely short of breath even while resting and feels lightheaded.',
            pertinentNegatives: 'No pain passing urine, no abdominal pain, no leg swelling, no haemoptysis (frank red blood), no known TB contact.',
            pastMedicalHistory: 'Benign Prostatic Hyperplasia (BPH). No history of asthma, diabetes, or heart failure.',
            drugHistory: 'Tamsulosin 0.4mg nocte. Took paracetamol tablets at home two days ago with minimal relief.',
            allergies: 'No known drug allergies (NKDA).',
            socialAndLastMeal: 'Retired civil engineer. Ex-smoker (smoked 1 pack/day for 20 years, quit 6 years ago), occasional social alcohol. Last ate yesterday afternoon; passed very little dark urine today.'
        },
      },
    },
  
    sepsisSixItems: [
      { id: 'o2',     label: '1. High-Flow Oxygen (Target SpO2 ≥ 94%)' },
      { id: 'bc',     label: '2. Blood Cultures (Before IV Antibiotics)' },
      { id: 'abx',    label: '3. Broad-Spectrum IV Antibiotics' },
      { id: 'fluids', label: '4. IV Crystalloid Fluid Resuscitation' },
      { id: 'lac',    label: '5. Measure Serum Lactate & FBC/U&E' },
      { id: 'uo',     label: '6. Catheterize & Hourly Urine Output' }
    ],
  
    clinicalActions: {
      exam: [
        { id: 'ex_airway', title: 'A: Assess Airway & GCS', sub: 'Check patency, vocalization & Glasgow Coma Scale', tag: 'Airway', cam: 'head' },
        { id: 'ex_chest',  title: 'B: Auscultate Thorax', sub: 'Listen to lung fields & assess respiratory effort', tag: 'Breathing', cam: 'chest' },
        { id: 'ex_crt',    title: 'C: Check Pulse & CRT', sub: 'Assess radial pulse volume & capillary refill time', tag: 'Circulation', cam: 'arm' },
        { id: 'ex_abdo',   title: 'D/E: Palpate Abdomen & Loin', sub: 'Examine for peritonism, renal angle tenderness & rashes', tag: 'Exposure', cam: 'default' }
      ],
      procedures: [
        { id: 'proc_o2',    title: 'Apply 15L/min O2 (Non-Rebreather)', sub: 'High-flow reservoir mask oxygen therapy', tag: 'Oxygen', cam: 'head' },
        { id: 'proc_iv',    title: 'Insert 2x Large-Bore IV Cannulae', sub: 'Bilateral 16G antecubital fossa venous access', tag: 'Access', cam: 'arm' },
        { id: 'proc_foley', title: 'Insert Foley Catheter + Urometer', sub: 'Strict hourly urine output measurement', tag: 'Output', cam: 'default' }
      ],
      drugs: [
      // --- 1. IV FLUIDS (CRYSTALLOIDS & COLLOIDS) ---
      {
        id: 'drug_saline',
        category: '💧 IV Fluids (Crystalloids & Colloids)',
        title: '0.9% Sodium Chloride (Normal Saline)',
        tag: '500mL STAT',
        sub: 'Isotonic crystalloid bolus • Expands intravascular volume (+MAP, +UO)',
        cam: 'arm'
      },
      {
        id: 'drug_rl',
        category: '💧 IV Fluids (Crystalloids & Colloids)',
        title: "Hartmann's / Ringer's Lactate",
        tag: '500mL STAT',
        sub: 'Balanced isotonic crystalloid • Preferred in sepsis resuscitation',
        cam: 'arm'
      },
      {
        id: 'drug_d5w',
        category: '💧 IV Fluids (Crystalloids & Colloids)',
        title: '5% Dextrose in Water (D5W)',
        tag: '500mL IV',
        sub: 'Hypotonic free water • Poor intravascular retention (minimal BP support)',
        cam: 'arm'
      },
      {
        id: 'drug_albumin',
        category: '💧 IV Fluids (Crystalloids & Colloids)',
        title: '5% Human Albumin Solution',
        tag: '250mL IV',
        sub: 'Colloid oncotic expander • Second-line volume resuscitation',
        cam: 'arm'
      },

      // --- 2. ANTIBIOTICS (ANTIMICROBIALS) ---
      {
        id: 'drug_pip',
        category: '🦠 Antibiotics (Empiric Broad-Spectrum)',
        title: 'Piperacillin-Tazobactam (Tazocin)',
        tag: '4.5g IV',
        sub: 'Anti-pseudomonal penicillin + beta-lactamase inhibitor (Sepsis 1st-line)',
        cam: 'arm'
      },
      {
        id: 'drug_ceft',
        category: '🦠 Antibiotics (Empiric Broad-Spectrum)',
        title: 'Ceftriaxone 2g IV',
        tag: '2g STAT',
        sub: '3rd-gen cephalosporin • Broad Gram-negative & Gram-positive cover',
        cam: 'arm'
      },
      {
        id: 'drug_meropenem',
        category: '🦠 Antibiotics (Empiric Broad-Spectrum)',
        title: 'Meropenem 1g IV',
        tag: '1g STAT',
        sub: 'Carbapenem • Escalation cover for ESBL / severe septic shock',
        cam: 'arm'
      },
      {
        id: 'drug_metro',
        category: '🦠 Antibiotics (Empiric Broad-Spectrum)',
        title: 'Metronidazole 500mg IV',
        tag: '500mg IV',
        sub: 'Nitroimidazole • Anaerobic cover only (insufficient monotherapy for urosepsis)',
        cam: 'arm'
      },
      {
        id: 'drug_amox_oral',
        category: '🦠 Antibiotics (Empiric Broad-Spectrum)',
        title: 'Amoxicillin 500mg (Narrow / Oral-Equivalent)',
        tag: '500mg',
        sub: 'Narrow-spectrum aminopenicillin • High Gram-negative resistance in sepsis',
        cam: 'arm'
      },

      // --- 3. VASOPRESSORS & INOTROPES ---
      {
        id: 'drug_norepi',
        category: '⚡ Vasopressors & Inotropes',
        title: 'Noradrenaline (Norepinephrine) Infusion',
        tag: 'TITRATE MAP',
        sub: 'Potent α1 agonist • 1st-line vasopressor in fluid-refractory septic shock',
        cam: 'arm'
      },
      {
        id: 'drug_vasopressin',
        category: '⚡ Vasopressors & Inotropes',
        title: 'Vasopressin (ADH) Infusion',
        tag: '0.03 U/min',
        sub: 'V1 receptor agonist • Catecholamine-sparing adjunct in refractory shock',
        cam: 'arm'
      },
      {
        id: 'drug_dobutamine',
        category: '⚡ Vasopressors & Inotropes',
        title: 'Dobutamine Infusion',
        tag: 'INOTROPE',
        sub: 'β1 agonist + β2 vasodilation • Increases CO, may drop BP if hypovolemic',
        cam: 'arm'
      },

      // --- 4. ANALGESICS & ANTIPYRETICS ---
      {
        id: 'drug_para',
        category: '🌡️ Analgesics & Antipyretics',
        title: 'IV Paracetamol (Acetaminophen)',
        tag: '1g IV',
        sub: 'Central antipyretic & mild analgesic • Safe hemodynamic profile',
        cam: 'arm'
      },
      {
        id: 'drug_morphine',
        category: '🌡️ Analgesics & Antipyretics',
        title: 'IV Morphine Sulfate',
        tag: '5mg IV',
        sub: 'Opioid analgesic • Histamine release & venodilation (risk of hypotension & ↓RR)',
        cam: 'arm'
      },
      {
        id: 'drug_diclofenac',
        category: '🌡️ Analgesics & Antipyretics',
        title: 'IV Diclofenac (NSAID)',
        tag: '75mg IV',
        sub: 'COX inhibitor • Nephrotoxic in hypoperfused sepsis (↓renal perfusion / AKI risk)',
        cam: 'arm'
      },

      // --- 5. CARDIOVASCULAR / ANTIHYPERTENSIVES / DIURETICS (HAZARD TRAPS) ---
      {
        id: 'drug_furosemide',
        category: '⚠️ Diuretics & Vasodilators (Use Caution)',
        title: 'IV Furosemide (Loop Diuretic)',
        tag: '40mg IV',
        sub: 'Forces diuresis • Depletes intravascular preload (severe BP drop in shock)',
        cam: 'arm'
      },
      {
        id: 'drug_gtn',
        category: '⚠️ Diuretics & Vasodilators (Use Caution)',
        title: 'IV Glyceryl Trinitrate (Nitroglycerin)',
        tag: 'INFUSION',
        sub: 'Potent venodilator • Contraindicated in SBP < 90 mmHg (precipitates collapse)',
        cam: 'arm'
      },
      {
        id: 'drug_labetalol',
        category: '⚠️ Diuretics & Vasodilators (Use Caution)',
        title: 'IV Labetalol (Alpha/Beta Blocker)',
        tag: '20mg IV',
        sub: 'Antihypertensive • Blunts compensatory tachycardia & drops MAP rapidly',
        cam: 'arm'
      },

      // --- 6. ADJUNCTS & STEROIDS ---
      {
        id: 'drug_hydrocortisone',
        category: '🛡️ Endocrine & Resuscitation Adjuncts',
        title: 'IV Hydrocortisone 50mg',
        tag: '50mg IV QDS',
        sub: 'Corticosteroid • Supports vascular tone in refractory septic shock',
        cam: 'arm'
      }
    ],
      labs: [
        { id: 'lab_bc',   title: '2 Sets Blood Cultures', sub: 'Aerobic & anaerobic peripheral venous bottles', tag: 'Microbiology' },
        { id: 'lab_vbg',  title: 'Point-of-Care VBG & Lactate', sub: 'Immediate pH, base excess & serum lactate', tag: 'Blood Gas' },
        { id: 'lab_fbc',  title: 'Send FBC, U&E, CRP & Clotting', sub: 'Urgent full blood count, renal & inflammatory panel', tag: 'Haem/Chem' },
        { id: 'lab_msu',  title: 'Urine Dipstick & MSU Culture', sub: 'Bedside urinalysis & microscopy/culture', tag: 'Urinalysis' }
      ]
    }
  };