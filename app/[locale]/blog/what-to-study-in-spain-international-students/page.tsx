import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export const generateMetadata = () => pilotMetadata('study', 'en');
export default function Page(props: PilotRouteProps) {
  return renderPilot('study', 'en', props);
}
