import { UiKitPage } from '@/pages/ui-kit';
import { createRoute } from '@/shared/config/i18n/route';

const route = createRoute(UiKitPage, 'uiKit');
export const generateMetadata = route.generateMetadata;
export default route.Page;
