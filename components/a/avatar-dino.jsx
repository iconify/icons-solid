import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/d/dt6k0gbmr.css';
import '../../css/c/c38tlqb6j.css';
import '../../css/m/m9cezbbeb.css';
import '../../css/z/zj-ddpbol.css';
import '../../css/b/bqbrf--nf.css';
import '../../css/v/vhwhhzb1r.css';
import '../../css/z/zhgte1wfh.css';
import '../../css/i/iv8dy7-8l.css';
import '../../css/p/pj4zfvbhc.css';
import '../../css/d/d0eiqfb9s.css';
import '../../css/j/jvfd-yb5e.css';
import '../../css/t/tols8k9ha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="dt6k0gbmr wm-shadow"/><path class="c38tlqb6j wm-shadow"/><path class="m9cezbbeb wm-shadow"/><path class="wm-shadow zj-ddpbol"/><path class="bqbrf--nf wm-shadow"/><path class="vhwhhzb1r wm-shadow"/><path class="wm-k zhgte1wfh"/><path class="iv8dy7-8l wm-k"/><path class="pj4zfvbhc wm-k"/><path class="d0eiqfb9s wm-k"/><path class="jvfd-yb5e wm-k"/><path class="tols8k9ha wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-dino"} {...others} />);
}

export default Component;
