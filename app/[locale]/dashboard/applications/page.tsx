import { ApplicationsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ApplicationsPage, 'applications');
export const generateMetadata = route.generateMetadata;
export default route.Page;
