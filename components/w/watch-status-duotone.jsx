import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lttwebcdz.css';
import '../../css/c/cgcbw4b4n.css';
import '../../css/o/o3lghfbas.css';
import '../../css/c/cqhp25bam.css';
import '../../css/s/s8_geubzr.css';
import '../../css/w/wje4r-b6m.css';
import '../../css/m/mj2wfz1vw.css';
import '../../css/f/f-i3a9q9k.css';
import '../../css/w/wnn9vac4o.css';
import '../../css/h/hyow_9b2g.css';
import '../../css/y/yieya-ath.css';
import '../../css/s/s0kmg2b0k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lttwebcdz"/><path class="cgcbw4b4n"/><path class="o3lghfbas"/><path class="cqhp25bam"/><path class="s8_geubzr"/><path class="wje4r-b6m"/></g><path class="mj2wfz1vw"/><path class="f-i3a9q9k"/><path class="wnn9vac4o"/><path class="hyow_9b2g"/><path class="yieya-ath"/><path class="s0kmg2b0k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-status-duotone"} {...others} />);
}

export default Component;
