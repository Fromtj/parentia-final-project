import { LoginPage } from '@/pages/login';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(LoginPage, 'login');
export const generateMetadata = route.generateMetadata;
export default route.Page;
