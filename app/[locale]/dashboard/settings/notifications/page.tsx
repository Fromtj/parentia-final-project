import { NotificationSettingsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(NotificationSettingsPage, 'settingsNotifications');
export const generateMetadata = route.generateMetadata;
export default route.Page;
