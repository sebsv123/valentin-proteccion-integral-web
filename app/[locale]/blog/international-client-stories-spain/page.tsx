import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export const generateMetadata = () => pilotMetadata('stories', 'en');
export default function Page(props: PilotRouteProps) {
  return renderPilot('stories', 'en', props);
}
