import {pilotMetadata,renderPilot,type PilotRouteProps} from '@/lib/editorial-pilot/page';
export const dynamic='force-dynamic';
export const generateMetadata=()=>pilotMetadata('senior','en');
export default function Page(props:PilotRouteProps){return renderPilot('senior','en',props);}
