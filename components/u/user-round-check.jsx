import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j5z3_0-ty.css';
import '../../css/w/we1hgfc6d.css';
import '../../css/w/wew-b54kk.css';
import '../../css/x/x1-f2vbhc.css';
import '../../css/g/g48vln-ry.css';
import '../../css/e/ee25r3b4q.css';
import '../../css/s/ssjtj0bgb.css';
import '../../css/v/v_tbq2bff.css';
import '../../css/q/qb69vubws.css';
import '../../css/n/nr3vtob4p.css';
import '../../css/u/uylvf3azr.css';
import '../../css/l/lq350xb5m.css';
import '../../css/n/nhldjxyhj.css';
import '../../css/v/vwp-s0tir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j5z3_0-ty wm-shadow"/><path class="we1hgfc6d wm-shadow"/><path class="wew-b54kk wm-k"/><path class="wm-k x1-f2vbhc"/><path class="g48vln-ry wm-k"/><path class="ee25r3b4q wm-k"/><path class="ssjtj0bgb wm-shine"/><path class="v_tbq2bff wm-shine"/><path class="qb69vubws wm-k"/><path class="nr3vtob4p wm-s"/><path class="uylvf3azr wm-s"/><path class="lq350xb5m wm-s"/><path class="nhldjxyhj wm-s"/><path class="vwp-s0tir wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:user-round-check"} {...others} />);
}

export default Component;
