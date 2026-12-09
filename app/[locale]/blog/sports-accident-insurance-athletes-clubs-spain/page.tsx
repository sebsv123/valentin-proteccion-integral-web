import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export function generateMetadata() {
  return pilotMetadata('sports', 'en');
}
export default function Page(props: PilotRouteProps) {
  return renderPilot('sports', 'en', props);
}
