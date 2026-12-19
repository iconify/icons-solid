import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/awga7ub-y.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/q/q1pcx-l-q.css';
import '../../css/y/yg8iqfbjv.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="awga7ub-y"/><path class="i8qv5acvc"/><path class="q1pcx-l-q"/><path class="yg8iqfbjv"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-circle-twotone"} {...others} />);
}

export default Component;
