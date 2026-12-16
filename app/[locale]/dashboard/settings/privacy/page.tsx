import { PrivacySettingsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(PrivacySettingsPage, 'settingsPrivacy');
export const generateMetadata = route.generateMetadata;
export default route.Page;
