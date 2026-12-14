import {pilotMetadata,renderPilot,type PilotRouteProps} from '@/lib/editorial-pilot/page';
export const dynamic='force-dynamic';
export function generateMetadata(){return pilotMetadata('business','en')}
export default function Page(props:PilotRouteProps){return renderPilot('business','en',props)}
