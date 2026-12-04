export const SERVICE_CATEGORIES = [
  'All Services',
  'Nursing',
  'Therapy',
  'Personal Care',
  'Support Services',
];

export const SERVICES = [
  {
    id: 'nursing-services',
    name: 'Nursing Services',
    category: 'Nursing',
    popular: true,
    shortDescription:
      'Skilled in-home nursing care delivered by licensed registered nurses and vocational nurses.',
    image:
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=900&q=80',
    overview:
      'GreenApple Healthcare provides skilled nursing services in the comfort of your home. Our licensed nurses work closely with you, your family, and your physician to support ongoing care needs with compassion and clinical professionalism.',
    whoNeeds: [
      'Patients transitioning home after a hospital stay or surgery',
      'Individuals managing chronic health conditions at home',
      'Patients requiring wound care, medication management, or IV support',
      'Families seeking dependable, licensed nursing oversight at home',
    ],
    includes: [
      'Comprehensive nursing assessments and care coordination',
      'Medication administration and education',
      'Wound care and dressing changes',
      'Vital signs monitoring and health status updates',
      'Communication with your primary physician',
    ],
    benefits: [
      'Receive attentive, one-on-one nursing care in familiar surroundings',
      'Consistent communication between your care team and family',
      'Personalized care schedules tailored to your daily routine',
    ],
    howItWorks: [
      'Submit a service request or call our 24/7 care coordination team.',
      'We review your care needs and coordinate with your physician if needed.',
      'A licensed nurse is matched to your home care plan.',
      'Ongoing visits are scheduled at times that work best for you.',
    ],
    faqs: [
      {
        q: 'Are your nurses licensed?',
        a: 'Yes. All GreenApple Healthcare nursing services are provided by licensed, background-checked nursing professionals.',
      },
      {
        q: 'Can nursing visits be scheduled around family availability?',
        a: 'Yes, we work with you to arrange visit times that fit your household routine.',
      },
    ],
  },
  {
    id: 'physical-therapy',
    name: 'Physical Therapy',
    category: 'Therapy',
    popular: true,
    shortDescription:
      'Personalized in-home physical therapy to support mobility, strength, and safe daily movement.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    overview:
      'Our in-home Physical Therapy services help patients work toward improved mobility, balance, and functional independence right where they live. Therapists evaluate your home environment and design practical exercises tailored to your pace.',
    whoNeeds: [
      'Individuals recovering from orthopedic surgery or injury',
      'Older adults experiencing balance challenges or reduced mobility',
      'Patients who find traveling to an outpatient clinic difficult',
    ],
    includes: [
      'In-home mobility and functional movement assessment',
      'Customized strength and balance exercise plans',
      'Gait training and safe transfer techniques',
      'Home safety recommendations for easier movement',
    ],
    benefits: [
      'Practice movement in the exact spaces you use every day',
      'No stressful commute to and from therapy appointments',
      'One-on-one guidance from a licensed physical therapist',
    ],
    howItWorks: [
      'Request Physical Therapy through the app or by phone.',
      'A licensed therapist conducts an initial in-home evaluation.',
      'Together, you establish a comfortable, step-by-step therapy schedule.',
    ],
    faqs: [
      {
        q: 'Do I need special exercise equipment at home?',
        a: 'No. Your therapist adapts exercises to your home environment and brings any portable tools needed.',
      },
      {
        q: 'How long is a typical session?',
        a: 'Sessions are tailored to your comfort and care plan, typically lasting 45 to 60 minutes.',
      },
    ],
  },
  {
    id: 'home-health-aide',
    name: 'Home Health Aide',
    category: 'Personal Care',
    popular: true,
    shortDescription:
      'Compassionate daily living assistance with bathing, dressing, grooming, and light support.',
    image:
      'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=900&q=80',
    overview:
      'Our Home Health Aides provide respectful, hands-on assistance with everyday personal care tasks. We focus on preserving dignity, comfort, and safety so clients can feel supported in their own homes.',
    whoNeeds: [
      'Seniors who need a helping hand with daily personal routines',
      'Individuals recovering at home who need temporary daily support',
      'Family caregivers who need reliable, compassionate respite support',
    ],
    includes: [
      'Assistance with bathing, dressing, and personal grooming',
      'Support with safe mobility and transfers around the home',
      'Light meal preparation and hydration reminders',
      'Friendly companionship and attentive presence',
    ],
    benefits: [
      'Dignified, respectful support tailored to personal preferences',
      'Peace of mind for family members',
      'Flexible scheduling from a few hours to regular daily visits',
    ],
    howItWorks: [
      'Share your daily routine and support preferences.',
      'We match you with a trained, compassionate Home Health Aide.',
      'Your aide arrives on schedule to assist with agreed-upon daily tasks.',
    ],
    faqs: [
      {
        q: 'Can we request a consistent aide?',
        a: 'Yes, we prioritize continuity of care so you can build trust with a familiar caregiver.',
      },
    ],
  },
  {
    id: 'speech-therapy',
    name: 'Speech Therapy',
    category: 'Therapy',
    popular: true,
    shortDescription:
      'In-home speech, language, and swallowing support tailored to each individual’s communication goals.',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80',
    overview:
      'GreenApple Healthcare’s Speech Therapy services support individuals working on communication clarity, cognitive-linguistic skills, and safe swallowing habits in a calm, familiar home setting.',
    whoNeeds: [
      'Individuals experiencing speech or language changes after a health event',
      'Patients who need guidance with safe swallowing strategies',
      'Adults working on voice strength or cognitive communication',
    ],
    includes: [
      'Individualized speech and communication evaluation',
      'Targeted articulation, language, and voice exercises',
      'Swallowing safety education for patients and families',
      'Practical home communication strategies',
    ],
    benefits: [
      'Comfortable, distraction-free sessions at home',
      'Family members can easily learn supportive communication techniques',
      'Personalized pacing focused on meaningful everyday communication',
    ],
    howItWorks: [
      'Request a Speech Therapy consultation.',
      'A licensed speech-language pathologist evaluates your needs at home.',
      'Receive a personalized plan with regular guided sessions.',
    ],
    faqs: [
      {
        q: 'Can family members participate in sessions?',
        a: 'Yes! Family involvement is encouraged so everyone feels confident supporting communication at home.',
      },
    ],
  },
  {
    id: 'personal-assistance',
    name: 'Personal Assistance',
    category: 'Personal Care',
    popular: false,
    shortDescription:
      'Dependable non-medical help with errands, meal prep, light housekeeping, and companionship.',
    image:
      'https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=900&q=80',
    overview:
      'Personal Assistance services are designed to make everyday life easier and more enjoyable at home. From organizing daily routines to preparing nutritious meals, our team helps keep your household running smoothly.',
    whoNeeds: [
      'Older adults living independently who appreciate extra help',
      'Individuals recovering from illness who need household support',
      'Busy families seeking trusted companionship for a loved one',
    ],
    includes: [
      'Meal planning and preparation',
      'Light housekeeping, laundry, and tidying',
      'Medication reminders and appointment scheduling help',
      'Companionship and engaging conversation',
    ],
    benefits: [
      'Maintains a clean, organized, and comfortable home environment',
      'Reduces daily stress for both clients and family members',
      'Adaptable support as your needs change',
    ],
    howItWorks: [
      'Tell us which daily tasks you would like help with.',
      'We create a simple, flexible support schedule.',
      'Your Personal Assistant provides reliable, friendly help at home.',
    ],
    faqs: [
      {
        q: 'How is Personal Assistance different from Nursing?',
        a: 'Personal Assistance focuses on non-medical daily living, household tasks, and companionship, while Nursing provides licensed clinical care.',
      },
    ],
  },
  {
    id: 'respiratory-therapy',
    name: 'Respiratory Therapy',
    category: 'Nursing',
    popular: false,
    shortDescription:
      'Specialized in-home respiratory support, breathing education, and equipment guidance.',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    overview:
      'Our Respiratory Therapy services bring specialized breathing care and education into your home. We help patients and families feel confident managing respiratory routines and home breathing equipment.',
    whoNeeds: [
      'Patients managing ongoing breathing or pulmonary conditions at home',
      'Individuals using home oxygen or nebulizer equipment',
      'Patients transitioning home who need respiratory monitoring and education',
    ],
    includes: [
      'Respiratory status checks and breathing assessments',
      'Guidance on proper use of inhalers, nebulizers, and oxygen',
      'Breathing comfort techniques and energy conservation tips',
      'Coordination with your prescribing physician',
    ],
    benefits: [
      'Expert respiratory guidance without leaving home',
      'Clear, hands-on instruction for patients and caregivers',
      'Supportive monitoring for greater peace of mind',
    ],
    howItWorks: [
      'Submit a request for Respiratory Therapy.',
      'We coordinate with your care team and review equipment needs.',
      'A qualified respiratory specialist visits your home on schedule.',
    ],
    faqs: [
      {
        q: 'Do you help with home breathing equipment?',
        a: 'Yes, we provide education and guidance on safely using your prescribed respiratory devices.',
      },
    ],
  },
  {
    id: 'social-work-services',
    name: 'Social Work Services',
    category: 'Support Services',
    popular: false,
    shortDescription:
      'Compassionate counseling, care navigation, and community resource coordination for families.',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80',
    overview:
      'Navigating healthcare decisions can feel overwhelming. GreenApple Healthcare’s Medical Social Work Services offer emotional support, practical care planning, and connections to helpful community resources.',
    whoNeeds: [
      'Families adjusting to a new diagnosis or long-term care plan',
      'Patients seeking help with community support programs',
      'Caregivers experiencing stress who need guidance and resources',
    ],
    includes: [
      'Psychosocial assessment and supportive counseling',
      'Connection to local community and financial assistance resources',
      'Long-term care planning and family communication support',
      'Care coordination alongside nurses and therapists',
    ],
    benefits: [
      'Reduces stress when navigating complex care decisions',
      'Connects families to trusted local resources',
      'Supports emotional well-being for both patients and caregivers',
    ],
    howItWorks: [
      'Request a Social Work consultation.',
      'Meet with a licensed medical social worker at home.',
      'Receive a tailored resource and support plan.',
    ],
    faqs: [
      {
        q: 'Is Social Work support available for family caregivers too?',
        a: 'Yes, our social workers support both the patient and their family caregivers.',
      },
    ],
  },
  {
    id: 'occupational-therapy',
    name: 'Occupational Therapy',
    category: 'Therapy',
    popular: false,
    shortDescription:
      'Practical in-home therapy focused on everyday activities, independence, and home safety.',
    image:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80',
    overview:
      'Occupational Therapy at GreenApple Healthcare helps individuals perform meaningful daily activities—such as dressing, cooking, and moving safely around the house—with greater confidence and independence.',
    whoNeeds: [
      'Individuals adapting to physical changes after surgery or illness',
      'Seniors wanting to make their home safer and easier to navigate',
      'Patients working on fine motor skills and daily self-care routines',
    ],
    includes: [
      'Home safety and daily living skills evaluation',
      'Adaptive techniques for dressing, bathing, and kitchen tasks',
      'Recommendations for helpful home modifications or grab bars',
      'Fine motor and upper-body coordination exercises',
    ],
    benefits: [
      'Practical solutions tailored to your actual home layout',
      'Promotes confidence in everyday routines',
      'Supports safer independent living',
    ],
    howItWorks: [
      'Book an Occupational Therapy request.',
      'An occupational therapist assesses your daily routines at home.',
      'Work together on practical strategies and adaptive techniques.',
    ],
    faqs: [
      {
        q: 'What does an occupational therapist look at during a home visit?',
        a: 'They look at how you move through daily tasks—like getting dressed or preparing a meal—and suggest safe, practical ways to make them easier.',
      },
    ],
  },
];
