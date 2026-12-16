import type {
  Activity,
  Application,
  CommunityGroup,
  ContentText,
  ParentProfile,
  Request,
  Review,
  Service,
  Specialization,
  SpecialistProfile,
  User,
} from '../types';

const t = (ru: string, en: string): ContentText => ({ ru, en });
const AT = '2026-11-02T09:00:00.000Z';
const stamps = { createdAt: AT, updatedAt: AT };
const city = t('Душанбе', 'Dushanbe');

function user(slug: string, fullName: string, roles: User['roles']): User {
  return {
    id: `usr_${slug}`,
    fullName,
    email: `${slug}@demo.parentia.example`,
    phone: '+000 000 000 000',
    roles,
    activeRole: roles[0] ?? 'parent',
    language: 'ru',
    privacy: { showPhone: false, showEmail: false, showProfileInCatalog: true },
    notificationPreferences: { applications: true, reviews: true, community: true, activities: true },
    ...stamps,
  };
}

export const DEMO_ACCOUNTS = {
  parent: 'usr_parent',
  specialist: 'usr_specialist',
  both: 'usr_both',
} as const;

const users: User[] = [
  user('parent', 'Мадина Каримова', ['parent']),
  user('specialist', 'Нигора Рахимова', ['specialist']),
  user('both', 'Фаррух Саидов', ['parent', 'specialist']),
  user('tutor', 'Анна Петрова', ['specialist']),
  user('therapist', 'Зарина Шарипова', ['specialist']),
  user('coach', 'Рустам Назаров', ['specialist']),
];

const parentProfile = (slug: string, needs: ContentText): ParentProfile => ({
  id: `par_${slug}`,
  userId: `usr_${slug}`,
  city,
  familyNeeds: needs,
  childAgeGroups: ['3-6'],
  desiredSpecializations: ['nanny', 'speech-therapist'],
  schedule: ['weekday-afternoons'],
  preferredContact: ['email'],
  ...stamps,
});

function specialist(
  slug: string,
  mainSpecialization: Specialization,
  category: SpecialistProfile['category'],
  experienceYears: number,
  headline: ContentText,
  bio: ContentText,
): SpecialistProfile {
  return {
    id: `spc_${slug}`,
    userId: `usr_${slug}`,
    category,
    mainSpecialization,
    headline,
    bio,
    city,
    education: [
      {
        institution: t('Педагогический институт', 'Teaching Institute'),
        level: 'bachelor',
        field: t('Педагогика', 'Pedagogy'),
        year: 2018,
      },
    ],
    qualifications: [t('Первая помощь детям', 'Paediatric first aid')],
    experienceYears,
    skills: [t('Игровые занятия', 'Play-based activities')],
    languages: ['ru', 'tg'],
    workFormats: ['in-person', 'online'],
    schedule: ['weekday-afternoons', 'weekends'],
    available: true,
    preferredContact: ['email'],
    ...stamps,
  };
}

function service(
  slug: string,
  specialization: Specialization,
  amount: number,
  title: ContentText,
): Service {
  return {
    id: `svc_${slug}`,
    ownerId: `usr_${slug}`,
    specialization,
    title,
    description: t(
      'Занятия с учётом возраста и интересов ребёнка.',
      'Sessions adapted to the child’s age and interests.',
    ),
    price: { amount, currency: 'TJS', unit: 'hour' },
    ageGroups: ['3-6', '6-10'],
    schedule: ['weekday-afternoons'],
    format: 'in-person',
    status: 'active',
    ...stamps,
  };
}

function request(
  slug: string,
  ownerId: string,
  specialization: Specialization,
  category: Request['category'],
  amount: number,
  title: ContentText,
): Request {
  return {
    id: `req_${slug}`,
    ownerId,
    title,
    description: t(
      'Ищем внимательного специалиста для регулярных занятий.',
      'We are looking for an attentive specialist for regular sessions.',
    ),
    category,
    specialization,
    ageGroup: '3-6',
    minExperienceYears: 2,
    schedule: ['weekday-afternoons'],
    format: 'in-person',
    city,
    budget: { amount, currency: 'TJS', unit: 'hour' },
    startDate: '2027-01-11',
    status: 'active',
    publishedAt: AT,
    updatedAt: AT,
  };
}

const applications: Application[] = [
  {
    id: 'app_completed',
    senderId: 'usr_specialist',
    receiverId: 'usr_parent',
    publicationId: 'req_reading',
    publicationType: 'request',
    publicationTitle: t('Подготовка к чтению', 'Early reading support'),
    message: t('Готова провести пробное занятие на следующей неделе.', 'Happy to run a trial session next week.'),
    experienceOrNeeds: t('6 лет работы с дошкольниками.', '6 years with preschool children.'),
    schedule: ['weekday-afternoons'],
    sharedContacts: ['email'],
    receiverSharedContacts: ['email'],
    status: 'accepted',
    collaboration: { status: 'completed', completedAt: AT },
    ...stamps,
  },
  {
    id: 'app_pending',
    senderId: 'usr_tutor',
    receiverId: 'usr_parent',
    publicationId: 'req_nanny',
    publicationType: 'request',
    publicationTitle: t('Няня на несколько вечеров в неделю', 'Nanny for a few evenings a week'),
    message: t('Свободна по вечерам и буду рада познакомиться.', 'I am free in the evenings and would love to meet.'),
    experienceOrNeeds: t('4 года работы с детьми 3–6 лет.', '4 years with children aged 3–6.'),
    schedule: ['weekday-evenings'],
    sharedContacts: ['email'],
    receiverSharedContacts: [],
    status: 'pending',
    collaboration: null,
    ...stamps,
  },
];

const reviews: Review[] = [
  {
    id: 'rev_first',
    authorId: 'usr_parent',
    targetUserId: 'usr_specialist',
    applicationId: 'app_completed',
    rating: 5,
    text: t('Спокойный подход, ребёнок ждал занятий.', 'A calm approach; our child looked forward to each session.'),
    ...stamps,
  },
];

function activity(
  slug: string,
  category: Activity['category'],
  day: string,
  title: ContentText,
): Activity {
  return {
    id: `act_${slug}`,
    title,
    description: t('Встреча для родителей и специалистов.', 'An event for parents and specialists.'),
    category,
    format: 'in-person',
    city,
    venue: t('Образовательный центр', 'Learning centre'),
    organizer: t('Команда Parentia', 'Parentia team'),
    startsAt: `${day}T05:00:00.000Z`,
    endsAt: `${day}T08:00:00.000Z`,
    publishedAt: AT,
    capacity: 30,
  };
}

const communityGroups: CommunityGroup[] = [
  { id: 'grp_parents', category: 'parenting', name: t('Родительский опыт', 'Parenting experience'), description: t('Обмен опытом и поддержка.', 'Sharing experience and support.') },
  { id: 'grp_learning', category: 'learning', name: t('Обучение и развитие', 'Learning and development'), description: t('Занятия, школа, развитие.', 'Lessons, school and development.') },
];

/** Keys match `db` collection names. */
export const seed = {
  users,
  parentProfiles: [
    parentProfile('parent', t('Нужна помощь с ребёнком после детского сада.', 'We need help after kindergarten.')),
    parentProfile('both', t('Ищем логопеда и няню.', 'Looking for a speech therapist and a nanny.')),
  ],
  specialistProfiles: [
    specialist('specialist', 'preschool-teacher', 'education', 6, t('Педагог дошкольного образования', 'Preschool teacher'), t('Помогаю детям готовиться к школе через игру и чтение.', 'I help children prepare for school through play and reading.')),
    specialist('both', 'art-teacher', 'development', 3, t('Преподаватель рисования', 'Art teacher'), t('Веду небольшие творческие занятия для детей.', 'I run small creative classes for children.')),
    specialist('tutor', 'nanny', 'childcare', 4, t('Няня с педагогическим образованием', 'Nanny with teaching background'), t('Присматриваю за детьми и организую спокойный досуг.', 'I care for children and plan calm activities.')),
    specialist('therapist', 'speech-therapist', 'development', 9, t('Логопед', 'Speech therapist'), t('Занимаюсь развитием речи у дошкольников.', 'I support speech development in preschoolers.')),
    specialist('coach', 'sports-coach', 'development', 7, t('Детский тренер', 'Children’s sports coach'), t('Провожу подвижные занятия для разных возрастов.', 'I lead active sessions for different ages.')),
  ],
  services: [
    service('specialist', 'preschool-teacher', 80, t('Подготовка к школе', 'School readiness')),
    service('both', 'art-teacher', 60, t('Творческие занятия', 'Creative classes')),
    service('tutor', 'nanny', 45, t('Няня на вечер', 'Evening nanny')),
    service('therapist', 'speech-therapist', 120, t('Занятия с логопедом', 'Speech therapy sessions')),
    service('coach', 'sports-coach', 70, t('Детская физкультура', 'Kids’ fitness')),
  ],
  requests: [
    request('reading', 'usr_parent', 'preschool-teacher', 'education', 80, t('Подготовка к чтению', 'Early reading support')),
    request('nanny', 'usr_parent', 'nanny', 'childcare', 50, t('Няня на несколько вечеров в неделю', 'Nanny for a few evenings a week')),
    request('speech', 'usr_both', 'speech-therapist', 'development', 110, t('Логопед для дошкольника', 'Speech therapist for a preschooler')),
  ],
  applications,
  reviews,
  favorites: [],
  activities: [
    activity('workshop', 'workshop', '2027-01-16', t('Мастерская развивающих игр', 'Learning games workshop')),
    activity('seminar', 'seminar', '2027-02-06', t('Семинар о детской речи', 'Seminar on children’s speech')),
    activity('festival', 'festival', '2027-03-20', t('Семейный весенний фестиваль', 'Family spring festival')),
  ],
  activityRegistrations: [],
  communityGroups,
  discussions: [
    {
      id: 'dsc_routine',
      groupId: 'grp_parents',
      authorId: 'usr_parent',
      category: 'parenting' as const,
      title: t('Как вы выстраиваете вечерний режим?', 'How do you set up an evening routine?'),
      body: t('Поделитесь, что помогает вашей семье спокойно заканчивать день.', 'What helps your family end the day calmly?'),
      ...stamps,
    },
  ],
  comments: [
    {
      id: 'cmt_first',
      discussionId: 'dsc_routine',
      authorId: 'usr_specialist',
      parentCommentId: null,
      body: t('Помогает одна и та же последовательность действий каждый вечер.', 'Keeping the same sequence every evening helps.'),
      ...stamps,
    },
  ],
  notifications: [
    { id: 'ntf_parent', userId: 'usr_parent', type: 'applicationReceived' as const, href: '/dashboard/received', read: false, createdAt: AT },
    { id: 'ntf_specialist', userId: 'usr_specialist', type: 'reviewReceived' as const, href: '/dashboard/reviews', read: false, createdAt: AT },
  ],
  contactMessages: [],
};
