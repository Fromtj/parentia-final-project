import { ReviewsPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(ReviewsPage, 'reviews');
export const generateMetadata = route.generateMetadata;
export default route.Page;
