import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qh778zb4x.css';
import '../../css/w/wkn8k7bxu.css';
import '../../css/d/doz4-mp1s.css';
import '../../css/i/irw5ehsqm.css';
import '../../css/r/rygktqbdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qh778zb4x"/><path class="wkn8k7bxu"/><path class="doz4-mp1s"/><path class="irw5ehsqm"/><path class="rygktqbdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-2-outline"} {...others} />);
}

export default Component;
