import { ProfileSettingsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ProfileSettingsPage, 'settingsProfile');
export const generateMetadata = route.generateMetadata;
export default route.Page;
