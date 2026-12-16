import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a7kf3nbjh.css';
import '../../css/p/p-bvf3rhf.css';
import '../../css/i/iiw17_b2e.css';
import '../../css/o/o1ewv2b2w.css';
import '../../css/l/l7etkjvti.css';
import '../../css/b/b9gujjbsx.css';
import '../../css/z/zxwecrrbf.css';
import '../../css/r/rw_r_vbmv.css';
import '../../css/w/wxe5v4b3x.css';
import '../../css/k/kh8un1b4n.css';
import '../../css/v/vy197rxzq.css';
import '../../css/c/ca_2d-bwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a7kf3nbjh"/><path class="p-bvf3rhf"/><path class="iiw17_b2e"/><path class="o1ewv2b2w wm-shine"/><path class="l7etkjvti wm-shine"/><path class="b9gujjbsx wm-k"/><path class="wm-k zxwecrrbf"/><path class="rw_r_vbmv wm-k"/><path class="wm-k wxe5v4b3x"/><path class="kh8un1b4n"/><path class="vy197rxzq"/><path class="ca_2d-bwv wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cable-car"} {...others} />);
}

export default Component;
