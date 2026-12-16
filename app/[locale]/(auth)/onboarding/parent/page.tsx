import { ParentOnboardingPage } from '@/pages/onboarding';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ParentOnboardingPage, 'onboardingParent');
export const generateMetadata = route.generateMetadata;
export default route.Page;
