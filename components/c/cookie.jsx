import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kwamf-fdv.css';
import '../../css/o/oms_t0bkr.css';
import '../../css/p/pi_m5hwos.css';
import '../../css/a/a3qaayall.css';
import '../../css/q/qm73utbsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kwamf-fdv"/><path class="oms_t0bkr"/><path class="pi_m5hwos"/><path class="a3qaayall"/><path class="qm73utbsg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cookie"} {...others} />);
}

export default Component;
