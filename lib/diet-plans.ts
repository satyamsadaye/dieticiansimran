import type { LucideIcon } from 'lucide-react'
import { Baby, Droplets, Flower2, HeartPulse, Leaf, Scale, ShieldCheck, Sparkles } from 'lucide-react'

export const PLAN_PRICE = 2000
export const RAZORPAY_PAYMENT_URL = 'https://pages.razorpay.com/dtsimrankumawat'

export type IntakeQuestion = {
  id: string
  label: string
  type: 'text' | 'number' | 'select' | 'textarea'
  options?: string[]
  placeholder?: string
  suffix?: string
  hint?: string
  optional?: boolean
  wide?: boolean
}

export type DietPlan = {
  slug: string
  name: string
  category: string
  label: string
  description: string
  heroLine: string
  intakeTitle: string
  intakeNote: string
  icon: LucideIcon
  poster: { from: string; to: string; accent: string; ink: string }
  image: string
  imageAlt: string
  ribbon?: string
  includes: string[]
  questions: IntakeQuestion[]
}

export const DIET_PLANS: DietPlan[] = [
  {
    slug: 'weight-loss',
    name: 'The Weight-Off Plan',
    category: 'Weight Loss',
    label: 'Weight Loss',
    ribbon: 'Most taken',
    description:
      'Lose weight the sustainable way. A personalised plan that fits your routine — no starving, no crash diets.',
    heroLine: 'No starving. No crash diets. Just food that fits your real life.',
    intakeTitle: 'Your weight journey',
    intakeNote: 'So the plan matches your body, your routine and the goal you have in mind.',
    icon: Scale,
    poster: { from: '#c98c7e', to: '#a8695b', accent: '#f0c9b8', ink: '#8a4f42' },
    image: '/images/diet-plans/weight-loss.jpg',
    imageAlt:
      'A colourful bowl of grains, roasted vegetables and fresh salad for sustainable weight loss',
    includes: [
      'A personalised daily meal plan built around your routine',
      'Portion guidance for Indian meals — roti, rice, sabzi, dal',
      'Smart swaps for cravings, eating out and travel',
      'Weekly check-ins and adjustments as you progress',
    ],
    questions: [
      {
        id: 'goal_weight',
        label: 'Goal weight',
        type: 'number',
        suffix: 'kg',
        placeholder: 'e.g. 65',
        hint: 'A rough target is fine.',
      },
      {
        id: 'eating_pattern',
        label: 'Food preference',
        type: 'select',
        options: ['Vegetarian', 'Eggetarian', 'Non-vegetarian', 'Vegan', 'Jain'],
      },
      {
        id: 'activity',
        label: 'How active are you?',
        type: 'select',
        wide: true,
        options: [
          'Mostly desk-bound',
          'Light walks through the day',
          'Exercise 2–3 times a week',
          'Active training 4+ times a week',
        ],
      },
      {
        id: 'medical',
        label: 'Anything of these for me to know?',
        type: 'select',
        wide: true,
        options: [
          'Nothing I know of',
          'Thyroid',
          'PCOS / PCOD',
          'Diabetes',
          'High blood pressure',
          'Other (I will mention below)',
        ],
      },
      {
        id: 'eating_out',
        label: 'Meals outside home',
        type: 'select',
        options: ['Rarely', 'A few times a week', 'Mostly eating out'],
      },
      {
        id: 'timeline',
        label: 'Your pace',
        type: 'select',
        options: ['3 months', '6 months', 'Slow and steady', 'Not sure yet'],
      },
      {
        id: 'notes',
        label: 'Anything else you want me to know?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Work hours, sleep, past diets that failed, cravings…',
      },
    ],
  },
  {
    slug: 'diabetes-care',
    name: 'The Sugar-Balance Plan',
    category: 'Diabetes Care',
    label: 'Diabetes Care',
    description:
      'Take charge of your blood sugar with balanced meals, smart swaps and eating habits that fit real life.',
    heroLine: 'Steady sugar, without giving up the food you grew up with.',
    intakeTitle: 'Your sugar picture',
    intakeNote: 'Your latest readings help me set portions and meal timing that actually work for you.',
    icon: Droplets,
    poster: { from: '#7fa487', to: '#5c8068', accent: '#cfe0cf', ink: '#3f6350' },
    image: '/images/diet-plans/diabetes-care.jpg',
    imageAlt:
      'A traditional Indian thali with chapati, dal, curd and seasonal vegetables portioned for balanced blood sugar',
    includes: [
      'Meal plan built around your sugar readings and medication',
      'Carb pairing and portion guidance for Indian meals',
      'What to do when sugar drops or spikes',
      'Weekly review and adjustments based on your readings',
    ],
    questions: [
      {
        id: 'fasting_sugar',
        label: 'Fasting sugar',
        type: 'number',
        suffix: 'mg/dL',
        placeholder: 'e.g. 110',
      },
      {
        id: 'pp_sugar',
        label: 'Post-meal sugar (2 hrs after food)',
        type: 'number',
        suffix: 'mg/dL',
        placeholder: 'e.g. 165',
      },
      {
        id: 'hba1c',
        label: 'HbA1c, if you know it',
        type: 'number',
        suffix: '%',
        placeholder: 'e.g. 7.2',
        optional: true,
        hint: 'Check your last report. Leave blank if you are not sure.',
      },
      {
        id: 'medication',
        label: 'Medication right now',
        type: 'select',
        options: [
          'No medication',
          'Metformin',
          'Other oral tablets',
          'Insulin',
          'Insulin + tablets',
          'Not sure',
        ],
      },
      {
        id: 'since',
        label: 'Living with diabetes for',
        type: 'select',
        options: ['Less than 1 year', '1–5 years', 'More than 5 years'],
      },
      {
        id: 'eating_pattern',
        label: 'Food preference',
        type: 'select',
        options: ['Vegetarian', 'Eggetarian', 'Non-vegetarian', 'Vegan', 'Jain'],
      },
      {
        id: 'meal_timing',
        label: 'Usual dinner time',
        type: 'select',
        options: ['Before 7 pm', '7–8 pm', '8–9 pm', 'After 9 pm'],
      },
      {
        id: 'notes',
        label: 'Anything else about your sugar journey?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Hypo episodes, sugar spikes after certain foods, doctor instructions…',
      },
    ],
  },
  {
    slug: 'pcos-care',
    name: 'The PCOS Harmony Plan',
    category: 'PCOS & Hormonal Health',
    label: 'PCOS Care',
    description:
      'Support your hormones, energy and cycles with food-first nutrition made for everyday Indian kitchens.',
    heroLine: 'Food-first support for your cycles, energy and skin.',
    intakeTitle: 'Your cycle & symptoms',
    intakeNote: 'Hormones are personal. These details help me fine-tune your plan.',
    icon: Flower2,
    poster: { from: '#bb8fa9', to: '#966b87', accent: '#ecd5e3', ink: '#74495f' },
    image: '/images/diet-plans/pcos-care.jpg',
    imageAlt:
      'A chickpea and roasted pumpkin salad with seeds and leafy greens for PCOS and hormonal health',
    includes: [
      'Meal plan tuned to your cycle patterns and symptoms',
      'Insulin-friendly Indian meals that keep cravings in check',
      'Grocery list, snack ideas and eating-out help',
      'Regular check-ins to track energy, cycles and mood',
    ],
    questions: [
      {
        id: 'cycle',
        label: 'How are your periods usually?',
        type: 'select',
        options: ['Regular', 'Irregular', 'Missed for 3+ months', 'Not sure'],
      },
      {
        id: 'diagnosis',
        label: 'Where are you with a diagnosis?',
        type: 'select',
        wide: true,
        options: [
          'Diagnosed with PCOS / PCOD',
          'Suspected, not diagnosed yet',
          'Hormonal imbalance, no PCOS diagnosis',
          'Just want nutrition support',
        ],
      },
      {
        id: 'main_concern',
        label: 'What bothers you most?',
        type: 'select',
        wide: true,
        options: [
          'Weight gain',
          'Acne',
          'Hair fall',
          'Excess facial hair',
          'Sugar cravings',
          'Mood swings',
          'Irregular cycles',
        ],
      },
      {
        id: 'thyroid',
        label: 'Thyroid',
        type: 'select',
        options: ['No thyroid issue', 'Hypothyroidism', 'Hyperthyroidism', 'Not sure'],
      },
      {
        id: 'cravings',
        label: 'Cravings hit you when?',
        type: 'select',
        options: [
          'Evening time',
          'Late nights',
          'Around my cycle',
          'Stressful days',
          'Rarely',
        ],
      },
      {
        id: 'notes',
        label: 'Anything else about your cycle or symptoms?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Last period date, medicines you take, skin or hair treatments…',
      },
    ],
  },
  {
    slug: 'hypertension',
    name: 'The PressurePro Plan',
    category: 'Hypertension',
    label: 'Hypertension',
    description:
      'Say goodbye to high blood pressure with a heart-friendly diet, less salt and steady lifestyle changes.',
    heroLine: 'A heart-friendly plate that helps your blood pressure settle.',
    intakeTitle: 'Your blood pressure',
    intakeNote: 'Your readings guide how we season, portion and time your meals.',
    icon: HeartPulse,
    poster: { from: '#c98374', to: '#a45e52', accent: '#f2cfc2', ink: '#8a4438' },
    image: '/images/diet-plans/hypertension.jpg',
    imageAlt:
      'A vibrant beetroot salad with leafy greens and lemon for a heart-healthy, low-salt diet',
    includes: [
      'Low-salt Indian meal plan with flavour that still works',
      'Potassium-rich foods and sodium swaps',
      'How to read labels and eat out with less salt',
      'Review of your BP readings at every check-in',
    ],
    questions: [
      {
        id: 'bp_systolic',
        label: 'Systolic (top number)',
        type: 'number',
        suffix: 'mmHg',
        placeholder: 'e.g. 140',
        hint: 'From your latest reading.',
      },
      {
        id: 'bp_diastolic',
        label: 'Diastolic (bottom number)',
        type: 'number',
        suffix: 'mmHg',
        placeholder: 'e.g. 90',
      },
      {
        id: 'medication',
        label: 'Blood pressure tablets',
        type: 'select',
        options: ['No medication', 'One tablet a day', 'More than one tablet', 'Not sure'],
      },
      {
        id: 'salt',
        label: 'Salt at home',
        type: 'select',
        options: ['I add extra salt', 'I add a little', 'I rarely add salt', 'Not sure'],
      },
      {
        id: 'family_history',
        label: 'Family history of high BP',
        type: 'select',
        options: ['Yes', 'No', 'Not sure'],
      },
      {
        id: 'stress',
        label: 'Stress these days',
        type: 'select',
        options: ['Low', 'Moderate', 'High'],
      },
      {
        id: 'notes',
        label: 'Anything else I should know?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Medicines you take, cholesterol, dizziness, doctor instructions…',
      },
    ],
  },
  {
    slug: 'liver-care',
    name: 'The Liver-It-Up Plan',
    category: 'Liver Care',
    label: 'Liver Care',
    description:
      'Care for your liver with a balanced diet, hydration and daily habits that help you feel lighter and brighter.',
    heroLine: 'Lighter, brighter and kinder to your liver, one meal at a time.',
    intakeTitle: 'Your liver report',
    intakeNote: 'If a recent report is handy, add the enzyme values. Otherwise pick "not sure".',
    icon: ShieldCheck,
    poster: { from: '#a3ad72', to: '#7d8a52', accent: '#dfe3bb', ink: '#5c6934' },
    image: '/images/diet-plans/liver-care.jpg',
    imageAlt:
      'Fresh organic beetroots and carrots at a market, liver-friendly foods rich in antioxidants',
    includes: [
      'A liver-friendly plan built around your report and grade',
      'Foods to include and what to cut down on',
      'Simple habits for hydration, sugar and alcohol',
      'Check-ins that track energy, digestion and weight',
    ],
    questions: [
      {
        id: 'condition',
        label: 'What has been found?',
        type: 'select',
        wide: true,
        options: [
          'Fatty liver — Grade 1',
          'Fatty liver — Grade 2',
          'Fatty liver — Grade 3',
          'Raised liver enzymes',
          'Hepatitis',
          'Not sure',
        ],
      },
      {
        id: 'sgot',
        label: 'SGOT (AST), if you know it',
        type: 'number',
        suffix: 'U/L',
        placeholder: 'e.g. 42',
        optional: true,
      },
      {
        id: 'sgpt',
        label: 'SGPT (ALT), if you know it',
        type: 'number',
        suffix: 'U/L',
        placeholder: 'e.g. 55',
        optional: true,
      },
      {
        id: 'alcohol',
        label: 'Alcohol',
        type: 'select',
        options: ['I do not drink', 'Occasionally', 'Regularly', 'Stopped recently'],
      },
      {
        id: 'outside_food',
        label: 'Eating outside food',
        type: 'select',
        options: ['Rarely', 'A few times a week', 'Almost daily'],
      },
      {
        id: 'notes',
        label: 'Anything else from your report or doctor?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Ultrasound findings, medicines, sugar or cholesterol levels…',
      },
    ],
  },
  {
    slug: 'skin-hair',
    name: 'The Beauty Glow Plan',
    category: 'Skin & Hair Health',
    label: 'Skin & Hair Health',
    description:
      'Healthy skin and hair begin on your plate. Nourishing meals that help you glow from the inside out.',
    heroLine: 'Glow and stronger hair start on your plate.',
    intakeTitle: 'Your skin & hair',
    intakeNote: 'Small details help me spot what your plate may be missing.',
    icon: Sparkles,
    poster: { from: '#d5a874', to: '#b38551', accent: '#f3dcb9', ink: '#8a5c2c' },
    image: '/images/diet-plans/skin-hair.jpg',
    imageAlt:
      'Oranges and ripe avocado, vitamin C and healthy fats for glowing skin and strong hair',
    includes: [
      'Meals rich in protein, iron, zinc and vitamins A, C and E',
      'A plan that pairs skin and hair needs with your gut health',
      'Foods to reduce that can trigger breakouts',
      'Check-ins on skin, hair fall and energy',
    ],
    questions: [
      {
        id: 'concern',
        label: 'What is your main concern?',
        type: 'select',
        wide: true,
        options: [
          'Acne / breakouts',
          'Hair fall',
          'Dull skin',
          'Dry skin',
          'Oily skin',
          'Pigmentation / dark spots',
        ],
      },
      {
        id: 'duration',
        label: 'How long has this been going on?',
        type: 'select',
        options: ['Less than 3 months', '3–12 months', 'More than a year'],
      },
      {
        id: 'hair_fall',
        label: 'If it is hair fall — how?',
        type: 'select',
        options: ['All over, thinning', 'Patches', 'Seasonal', 'Not applicable'],
      },
      {
        id: 'water',
        label: 'Water in a day',
        type: 'select',
        options: ['Less than 1 L', '1–2 L', '2–3 L', '3 L or more'],
      },
      {
        id: 'supplements',
        label: 'Supplements you take',
        type: 'select',
        options: ['None', 'Vitamin D', 'Iron', 'Biotin', 'Collagen', 'More than one'],
      },
      {
        id: 'notes',
        label: 'Anything else — cycles, digestion, skin products?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Periods, gut issues, treatments or routines…',
      },
    ],
  },
  {
    slug: 'maternity-care',
    name: 'The Maternity Nutrition Plan',
    category: 'Maternity Care',
    label: 'Maternity Care',
    description:
      'For a healthy motherhood journey. Eat well through every stage of pregnancy — for you and your baby.',
    heroLine: 'Eating well for two, at every stage of the journey.',
    intakeTitle: 'Your pregnancy stage',
    intakeNote: 'So every trimester gets what it needs. Do share your doctor’s restrictions.',
    icon: Baby,
    poster: { from: '#cd948c', to: '#aa7069', accent: '#f0d4cd', ink: '#8a554c' },
    image: '/images/diet-plans/maternity-care.jpg',
    imageAlt:
      'An expectant mother preparing a fresh salad in a bright kitchen for maternity nutrition',
    includes: [
      'Trimester-wise meal plan with nutrient-dense Indian meals',
      'Guidance for nausea, cravings and safe foods',
      'Protein, iron, calcium and folate within your doctor’s guidance',
      'Regular check-ins through each stage',
    ],
    questions: [
      {
        id: 'weeks',
        label: 'How many weeks pregnant?',
        type: 'number',
        suffix: 'weeks',
        placeholder: 'e.g. 22',
        hint: 'If you have delivered recently, tell me that below.',
      },
      {
        id: 'stage',
        label: 'Stage',
        type: 'select',
        options: [
          'First trimester (0–12 weeks)',
          'Second trimester (13–27 weeks)',
          'Third trimester (28 weeks onwards)',
          'Post-delivery',
        ],
      },
      {
        id: 'first_pregnancy',
        label: 'First pregnancy?',
        type: 'select',
        options: ['Yes', 'No'],
      },
      {
        id: 'gestational_diabetes',
        label: 'Gestational diabetes',
        type: 'select',
        options: ['No', 'Yes', 'Not tested'],
      },
      {
        id: 'bp',
        label: 'Blood pressure',
        type: 'select',
        options: ['Normal', 'Slightly high', 'On medication', 'Not sure'],
      },
      {
        id: 'nausea',
        label: 'How has nausea been?',
        type: 'select',
        options: ['None', 'Morning sickness', 'Frequent nausea', 'Food aversions'],
      },
      {
        id: 'notes',
        label: 'Anything from your doctor — or foods you cannot eat?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Restrictions, supplements prescribed, allergies…',
      },
    ],
  },
  {
    slug: 'gut-health',
    name: 'The Gut-Reset Plan',
    category: 'Gut & Digestive Health',
    label: 'Gut Health',
    description:
      'Calm bloating, support digestion and feel lighter with gut-friendly meals made for Indian kitchens.',
    heroLine: 'Calm bloating, happier digestion and a lighter you.',
    intakeTitle: 'Your digestion',
    intakeNote: 'Tell me what your gut has been telling you.',
    icon: Leaf,
    poster: { from: '#7fa9a0', to: '#5c8a81', accent: '#cfe5df', ink: '#3e6a61' },
    image: '/images/diet-plans/gut-health.jpg',
    imageAlt:
      'A bowl of yogurt with blueberries, chia seeds and walnuts for gut-friendly probiotics and fibre',
    includes: [
      'A gut-friendly plan built around your symptoms and triggers',
      'Fibre, fermented foods and hydration done right',
      'Foods to pause and how to bring them back safely',
      'Check-ins that track bloating, digestion and energy',
    ],
    questions: [
      {
        id: 'symptom',
        label: 'What bothers you most?',
        type: 'select',
        wide: true,
        options: [
          'Bloating',
          'Acidity / reflux',
          'Constipation',
          'Loose motions',
          'Alternating both',
          'Gas',
        ],
      },
      {
        id: 'frequency',
        label: 'How often does it happen?',
        type: 'select',
        options: ['Daily', 'A few times a week', 'Occasionally'],
      },
      {
        id: 'triggers',
        label: 'Any food you have noticed sets it off?',
        type: 'select',
        options: ['Dairy', 'Wheat / gluten', 'Spicy food', 'Fried food', 'Not sure'],
      },
      {
        id: 'antibiotics',
        label: 'Antibiotics taken recently?',
        type: 'select',
        options: ['No', 'In the last month', 'In the last 3–6 months'],
      },
      {
        id: 'water',
        label: 'Water in a day',
        type: 'select',
        options: ['Less than 1 L', '1–2 L', '2–3 L', '3 L or more'],
      },
      {
        id: 'notes',
        label: 'Anything else about your gut?',
        type: 'textarea',
        wide: true,
        optional: true,
        placeholder: 'Tests done, medicines, how stress affects your digestion…',
      },
    ],
  },
]

export const PLAN_BY_SLUG: Record<string, DietPlan> = Object.fromEntries(
  DIET_PLANS.map((plan) => [plan.slug, plan]),
)
