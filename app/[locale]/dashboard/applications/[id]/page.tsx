import { ApplicationDetailsPage } from '@/pages/dashboard';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(ApplicationDetailsPage, 'application');
export const generateMetadata = route.generateMetadata;
export default route.Page;
