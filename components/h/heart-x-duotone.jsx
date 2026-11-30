import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q1bhvobke.css';
import '../../css/u/u07rvsbsv.css';
import '../../css/p/p6gq6sb7s.css';
import '../../css/y/yy70ksbqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q1bhvobke"/><path class="u07rvsbsv"/><path class="p6gq6sb7s"/><path class="yy70ksbqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heart-x-duotone"} {...others} />);
}

export default Component;
