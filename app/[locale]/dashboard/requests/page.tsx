import { RequestsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(RequestsPage, 'requests');
export const generateMetadata = route.generateMetadata;
export default route.Page;
