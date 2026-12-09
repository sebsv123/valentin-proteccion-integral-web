import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export function generateMetadata() {
  return pilotMetadata('passport', 'en');
}
export default function Page(props: PilotRouteProps) {
  return renderPilot('passport', 'en', props);
}
