import { CommunityGroupPage } from '@/pages/community-group';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(CommunityGroupPage, 'communityGroup');
export const generateMetadata = route.generateMetadata;
export default route.Page;
