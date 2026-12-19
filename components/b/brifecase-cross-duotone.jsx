import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tovqfc4ov.css';
import '../../css/z/zu23k5bov.css';
import '../../css/o/oyqqr-bww.css';
import '../../css/q/q-yd0zygy.css';
import '../../css/k/kqmuzdcgn.css';
import '../../css/m/m1bgi7btx.css';
import '../../css/w/wfo1cmxtc.css';
import '../../css/r/re-crh_xk.css';
import '../../css/d/dndj_jn8t.css';
import '../../css/n/nq_vg-bpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tovqfc4ov"/><path class="zu23k5bov"/><path class="oyqqr-bww"/></g><path class="q-yd0zygy"/><path class="kqmuzdcgn"/><path class="m1bgi7btx"/><path class="wfo1cmxtc"/><path class="re-crh_xk"/><path class="dndj_jn8t"/><path class="nq_vg-bpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-cross-duotone"} {...others} />);
}

export default Component;
