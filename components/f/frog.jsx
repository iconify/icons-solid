import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rffu64n4d.css';
import '../../css/c/cru9jq7oa.css';
import '../../css/k/kvkdt5bly.css';
import '../../css/l/lk4g138ws.css';
import '../../css/i/iwve-9bzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rffu64n4d"/><circle class="cru9jq7oa"/><circle class="kvkdt5bly"/><path class="lk4g138ws"/><path class="iwve-9bzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:frog"} {...others} />);
}

export default Component;
