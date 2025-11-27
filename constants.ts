import { Cause, CauseCategory, TeamMember, DonationPreset } from './types';

export const DONATION_PRESETS: DonationPreset[] = [
  { amount: 108, label: 'शुभ आरम्भ', significance: 'Auspicous 108 beads' },
  { amount: 1008, label: 'सहयोग', significance: 'Sahasra Nam' },
  { amount: 5100, label: 'महादान', significance: 'Great Offering' },
];

export const MOCK_CAUSES: Cause[] = [
  {
    id: '1',
    title: 'Restoration of Machindranath Temple',
    nepaliTitle: 'रातो मछिन्द्रनाथ मन्दिर पुनर्निर्माण',
    description: 'Supporting the structural integrity of the rain god\'s abode before the next Jatra.',
    location: 'Lalitpur, Patan',
    targetAmount: 5000000,
    raisedAmount: 3250000,
    image: 'https://picsum.photos/800/600?random=1',
    category: CauseCategory.Religious,
    isPunyaKosh: true,
    donorsCount: 1240,
    punyaMultiplier: 2
  },
  {
    id: '2',
    title: 'Brain Surgery for 5yo Aarav',
    nepaliTitle: '५ वर्षिया आरभको मस्तिष्क शल्यक्रिया',
    description: 'Emergency funds needed for life-saving surgery at Teaching Hospital.',
    location: 'Maharajgunj, Kathmandu',
    targetAmount: 800000,
    raisedAmount: 650000,
    image: 'https://picsum.photos/800/600?random=2',
    category: CauseCategory.Health,
    isPunyaKosh: false,
    donorsCount: 450
  },
  {
    id: '3',
    title: 'Clean Water for Dolpa Village',
    nepaliTitle: 'डोल्पाका लागि शुद्ध खानेपानी',
    description: 'Installing solar pumps to bring water up the mountain.',
    location: 'Dunai, Dolpa',
    targetAmount: 1200000,
    raisedAmount: 120000,
    image: 'https://picsum.photos/800/600?random=3',
    category: CauseCategory.Infrastructure,
    isPunyaKosh: false,
    donorsCount: 89
  },
  {
    id: '4',
    title: 'Pashupati Evening Aarti Fund',
    nepaliTitle: 'पशुपति सन्ध्या आरती कोष',
    description: 'Funding the oil, wicks, and prasad for the daily Bagmati Aarti.',
    location: 'Pashupatinath, KTM',
    targetAmount: 500000,
    raisedAmount: 480000,
    image: 'https://picsum.photos/800/600?random=4',
    category: CauseCategory.Religious,
    isPunyaKosh: true,
    donorsCount: 2200,
    punyaMultiplier: 1.5
  }
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Suman Shrestha', role: 'Lead Engineer', salary: 85000, image: 'https://picsum.photos/200/200?random=10' },
  { id: '2', name: 'Anjali Gurung', role: 'Field Coordinator', salary: 45000, image: 'https://picsum.photos/200/200?random=11' },
  { id: '3', name: 'Ramesh Jha', role: 'Finance Audit', salary: 60000, image: 'https://picsum.photos/200/200?random=12' },
];

export const STATS = [
  { label: 'Total Raised', value: 'रु २.४ करोड' },
  { label: 'Lives Touched', value: '१२,५००+' },
  { label: 'Transparency', value: '१००%' },
  { label: 'Districts', value: '७७' },
];