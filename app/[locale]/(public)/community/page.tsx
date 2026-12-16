import { CommunityPage } from '@/pages/community';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(CommunityPage, 'community');
export const generateMetadata = route.generateMetadata;
export default route.Page;
