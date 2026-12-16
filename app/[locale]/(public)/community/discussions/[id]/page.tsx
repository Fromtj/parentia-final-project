import { DiscussionDetailsPage } from '@/pages/discussion-details';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(DiscussionDetailsPage, 'discussion');
export const generateMetadata = route.generateMetadata;
export default route.Page;
