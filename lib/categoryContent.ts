import { CategoryId } from '@/types/invitation';

export interface CategoryContent {
  symbol: string;
  tagline: string;
  inviteText: string;
  eventLabel: string;
  closingText: string;
  storyLabel: string;
}

const content: Record<CategoryId, CategoryContent> = {
  wedding: {
    symbol: 'ॐ',
    tagline: 'Sacred Union',
    inviteText: 'With divine blessings and endless joy, we invite you to celebrate the sacred wedding ceremony',
    eventLabel: 'Wedding Events',
    closingText: 'We look forward to celebrating this beautiful wedding with you',
    storyLabel: 'Our Story',
  },
  nikkah: {
    symbol: '﷽',
    tagline: 'Blessed Union',
    inviteText: 'With the blessings of Allah, we invite you to celebrate the Nikkah ceremony',
    eventLabel: 'Nikkah Events',
    closingText: 'We look forward to celebrating this blessed union with you',
    storyLabel: 'Our Journey',
  },
  engagement: {
    symbol: '💍',
    tagline: 'Save the Date',
    inviteText: 'With joyful hearts, we invite you to celebrate our engagement',
    eventLabel: 'Engagement Events',
    closingText: 'We look forward to sharing this special moment with you',
    storyLabel: 'How We Met',
  },
  birthday: {
    symbol: '🎂',
    tagline: 'A Special Celebration',
    inviteText: 'With joy and excitement, we invite you to join in the birthday celebrations',
    eventLabel: 'Birthday Events',
    closingText: 'We look forward to celebrating this special milestone with you',
    storyLabel: 'About',
  },
  anniversary: {
    symbol: '❤️',
    tagline: 'Years of Love',
    inviteText: 'With grateful hearts, we invite you to celebrate our anniversary and the beautiful journey we have shared',
    eventLabel: 'Anniversary Events',
    closingText: 'We look forward to celebrating this milestone of love with you',
    storyLabel: 'Our Journey Together',
  },
};

export function getCategoryContent(category: CategoryId): CategoryContent {
  return content[category] || content.wedding;
}
