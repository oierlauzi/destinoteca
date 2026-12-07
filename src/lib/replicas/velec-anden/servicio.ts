import type { ReplicaImpl } from '../types';
import type { VelecFrame, VelecOptions } from './def';
import { blank, present } from './presenter';
import { mount, renderToString } from './render';

const impl: ReplicaImpl<VelecFrame, VelecOptions> = {
  present: (view) => present(view, 'servicio'),
  blank: () => blank('servicio'),
  renderToString: (frame, options) => renderToString(frame, options, 'servicio'),
  mount: (host, options, env) => mount(host, options, env, 'servicio', blank('servicio')),
};

export default impl as unknown as ReplicaImpl;
