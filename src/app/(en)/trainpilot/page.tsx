import TrainPilotLanding, { trainpilotMetadata } from '@/components/marketing/TrainPilotLanding';

// trainpilot.pablogarces.dev/ (rewrite in next.config.ts). The Spanish page is (es)/es/trainpilot.
export const metadata = trainpilotMetadata('en');

export default function TrainPilotHome() { return <TrainPilotLanding lang="en" />; }
