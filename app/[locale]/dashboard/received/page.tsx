import { ReceivedPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ReceivedPage, 'received');
export const generateMetadata = route.generateMetadata;
export default route.Page;
