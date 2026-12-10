import {
  pilotMetadata,
  renderPilot,
  type PilotRouteProps,
} from '@/lib/editorial-pilot/page';
export const dynamic = 'force-dynamic';
export function generateMetadata() {
  return pilotMetadata('latam', 'en');
}
export default function Page(props: PilotRouteProps) {
  return renderPilot('latam', 'en', props);
}
