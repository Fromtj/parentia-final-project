import { ProfilePage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ProfilePage, 'profile');
export const generateMetadata = route.generateMetadata;
export default route.Page;
