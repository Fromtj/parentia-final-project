import { ServicesPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ServicesPage, 'services');
export const generateMetadata = route.generateMetadata;
export default route.Page;
