import type { View } from '../../model';
import type { ReplicaImpl } from '../types';
import type { BodetRelojFrame, BodetRelojOptions } from './def';
import { mount, renderToString } from './render';

/** Whatever the board says, a clock shows the station's time. A view at the epoch is the page before any clock runs. */
const timeOf = (view: View): BodetRelojFrame => (view.now ? { time: view.now, zone: view.timeZone } : {});

const impl: ReplicaImpl<BodetRelojFrame, BodetRelojOptions> = { present: timeOf, blank: timeOf, renderToString, mount };

export default impl as unknown as ReplicaImpl;
