import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ik1skjm5h.css';
import '../../css/n/nlncn2brd.css';
import '../../css/f/fyuc60siu.css';
import '../../css/u/ub17vrbsg.css';
import '../../css/q/q6m0wnhgt.css';
import '../../css/o/oduwugbpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ik1skjm5h"/><path class="nlncn2brd"/><path class="fyuc60siu"/><path class="ub17vrbsg"/><path class="q6m0wnhgt"/><path class="oduwugbpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-item-outline"} {...others} />);
}

export default Component;
