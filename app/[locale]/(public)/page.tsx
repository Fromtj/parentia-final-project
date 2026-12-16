import { HomePage } from '@/pages/home';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(HomePage, 'home');
export const generateMetadata = route.generateMetadata;
export default route.Page;
