import { SpecialistsPage } from '@/pages/specialists';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(SpecialistsPage, 'specialists');
export const generateMetadata = route.generateMetadata;
export default route.Page;
