import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export function generateMetadata() {
  return pilotMetadata('renewal', 'en');
}
export default function Page(props: PilotRouteProps) {
  return renderPilot('renewal', 'en', props);
}
