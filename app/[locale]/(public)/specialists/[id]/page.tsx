import { SpecialistDetailsPage } from '@/pages/specialist-details';
import { createDetailsRoute } from '@/shared/config/i18n/route';

const route = createDetailsRoute(SpecialistDetailsPage, 'specialist');
export const generateMetadata = route.generateMetadata;
export default route.Page;
