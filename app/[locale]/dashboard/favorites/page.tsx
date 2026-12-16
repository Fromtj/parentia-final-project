import { FavoritesPage } from '@/pages/dashboard';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(FavoritesPage, 'favorites');
export const generateMetadata = route.generateMetadata;
export default route.Page;
