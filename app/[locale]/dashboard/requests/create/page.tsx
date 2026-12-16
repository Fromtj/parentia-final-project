import { RequestCreatePage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(RequestCreatePage, 'requestCreate');
export const generateMetadata = route.generateMetadata;
export default route.Page;
