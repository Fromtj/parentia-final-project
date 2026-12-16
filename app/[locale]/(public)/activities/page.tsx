import { ActivitiesPage } from '@/pages/activities';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ActivitiesPage, 'activities');
export const generateMetadata = route.generateMetadata;
export default route.Page;
