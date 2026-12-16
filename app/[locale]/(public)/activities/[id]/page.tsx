import { ActivityDetailsPage } from '@/pages/activity-details';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(ActivityDetailsPage, 'activity');
export const generateMetadata = route.generateMetadata;
export default route.Page;
