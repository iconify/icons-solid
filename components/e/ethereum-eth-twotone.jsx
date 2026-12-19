import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pzi1hwugz.css';
import '../../css/h/hfu_veb1g.css';
import '../../css/h/hnahplbjr.css';
import '../../css/l/laf3b_bet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pzi1hwugz"/><path class="hfu_veb1g"/><path class="hnahplbjr"/><path class="laf3b_bet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-eth-twotone"} {...others} />);
}

export default Component;
