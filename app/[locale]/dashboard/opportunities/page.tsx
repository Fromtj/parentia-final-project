import { BrowseOpportunitiesPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(BrowseOpportunitiesPage, 'browseOpportunities');
export const generateMetadata = route.generateMetadata;
export default route.Page;
