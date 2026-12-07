import type { ReplicaImpl } from '../types';
import type { VelecFrame, VelecOptions } from './def';
import { blank, present } from './presenter';
import { mount, renderToString } from './render';

const impl: ReplicaImpl<VelecFrame, VelecOptions> = {
  present: (view) => present(view, 'anden'),
  blank: () => blank('anden'),
  renderToString: (frame, options) => renderToString(frame, options, 'anden'),
  mount: (host, options, env) => mount(host, options, env, 'anden', blank('anden')),
};

export default impl as unknown as ReplicaImpl;
