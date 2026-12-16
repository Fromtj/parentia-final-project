import { OpportunityDetailsPage } from '@/pages/opportunity-details';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(OpportunityDetailsPage, 'opportunity');
export const generateMetadata = route.generateMetadata;
export default route.Page;
