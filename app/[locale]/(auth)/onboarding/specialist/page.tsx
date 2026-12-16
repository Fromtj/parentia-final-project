import { SpecialistOnboardingPage } from '@/pages/onboarding';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(SpecialistOnboardingPage, 'onboardingSpecialist');
export const generateMetadata = route.generateMetadata;
export default route.Page;
