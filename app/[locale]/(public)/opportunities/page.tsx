import { OpportunitiesPage } from '@/pages/opportunities';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(OpportunitiesPage, 'opportunities');
export const generateMetadata = route.generateMetadata;
export default route.Page;
