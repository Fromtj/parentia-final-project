import { RegisterPage } from '@/pages/register';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(RegisterPage, 'register');
export const generateMetadata = route.generateMetadata;
export default route.Page;
