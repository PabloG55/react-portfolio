import TrainPilotLanding, { trainpilotMetadata } from '@/components/marketing/TrainPilotLanding';

// trainpilot.pablogarces.dev/es (rewrite in next.config.ts). Lives under (es) so its HTML says lang="es".
export const metadata = trainpilotMetadata('es');

export default function TrainPilotInicio() { return <TrainPilotLanding lang="es" />; }
