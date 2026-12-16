import { AboutPage } from '@/pages/about';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(AboutPage, 'about');
export const generateMetadata = route.generateMetadata;
export default route.Page;
