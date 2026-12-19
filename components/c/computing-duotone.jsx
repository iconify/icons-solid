import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p2fj9hbry.css';
import '../../css/h/hq1mpsbbf.css';
import '../../css/v/vv3pd41wg.css';
import '../../css/g/glwwmsgdz.css';
import '../../css/g/gwzo1cc5g.css';
import '../../css/m/ml1iqv7gj.css';
import '../../css/k/krversbth.css';
import '../../css/u/umpf6sdjv.css';
import '../../css/q/q31aq4htk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p2fj9hbry"/><path class="hq1mpsbbf"/><path class="vv3pd41wg"/><path class="glwwmsgdz"/></g><path class="gwzo1cc5g"/><path class="ml1iqv7gj"/><path class="krversbth"/><path class="umpf6sdjv"/><path class="q31aq4htk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing-duotone"} {...others} />);
}

export default Component;
