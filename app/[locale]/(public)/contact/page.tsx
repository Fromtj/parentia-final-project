import { ContactPage } from '@/pages/contact';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ContactPage, 'contact');
export const generateMetadata = route.generateMetadata;
export default route.Page;
