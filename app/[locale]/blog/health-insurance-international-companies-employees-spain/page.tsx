import {pilotMetadata,renderPilot,type PilotRouteProps} from '@/lib/editorial-pilot/page';
export const dynamic='force-dynamic';
export const generateMetadata=()=>pilotMetadata('corporate','en');
export default function Page(props:PilotRouteProps){return renderPilot('corporate','en',props);}
