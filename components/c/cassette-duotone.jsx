import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/o/o3h51z8ku.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/k/kqi_3ibgw.css';
import '../../css/k/ki8hq3b_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="o3h51z8ku"/><path class="l0v-b4kbr"/><path class="kqi_3ibgw"/><path class="ki8hq3b_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cassette-duotone"} {...others} />);
}

export default Component;
