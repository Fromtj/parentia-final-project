import { OverviewPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(OverviewPage, 'overview');
export const generateMetadata = route.generateMetadata;
export default route.Page;
