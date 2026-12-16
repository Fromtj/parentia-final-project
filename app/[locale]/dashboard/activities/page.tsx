import { MyActivitiesPage } from '@/pages/dashboard-activities';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(MyActivitiesPage, 'myActivities');
export const generateMetadata = route.generateMetadata;
export default route.Page;
